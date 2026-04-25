package com.biblonova.backend.service;

import com.biblonova.backend.dto.response.UserResponseDTO;
import com.biblonova.backend.entity.Role;
import com.biblonova.backend.entity.User;
import com.biblonova.backend.exception.ResourceNotFoundException;
import com.biblonova.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private static final String DEFAULT_PROFILE_PICTURE_URL = "uploads/profiles/DefaultAvatar.png";

    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    @Transactional(readOnly = true)
    public UserResponseDTO getCurrentUserProfile(String email) {
        User user = findUserByEmail(email);
        return mapToUserResponse(user);
    }

    @Transactional
    public UserResponseDTO updateCurrentUserProfile(
            String email,
            String username,
            String firstName,
            String lastName,
            String bio,
            MultipartFile file
    ) throws IOException {
        User user = findUserByEmail(email);

        if (username != null && !username.isBlank() && !username.equals(user.getProfileUsername())) {
            if (userRepository.existsByUsername(username)) {
                throw new IllegalArgumentException("This username is already taken");
            }
            user.setUsername(username);
        }

        if (firstName != null) {
            user.setFirstName(firstName);
        }
        if (lastName != null) {
            user.setLastName(lastName);
        }
        if (bio != null) {
            user.setBio(bio);
        }

        if (file != null && !file.isEmpty()) {
            String pictureUrl = fileStorageService.saveFile(file, "profiles");
            user.setProfilePictureUrl(pictureUrl);
        } else if (!StringUtils.hasText(user.getProfilePictureUrl())) {
            user.setProfilePictureUrl(DEFAULT_PROFILE_PICTURE_URL);
        }

        User updatedUser = userRepository.save(user);
        return mapToUserResponse(updatedUser);
    }

    @Transactional
    public UserResponseDTO updateCurrentUserProfilePicture(String email, MultipartFile picture) throws IOException {
        User user = findUserByEmail(email);

        String pictureUrl = fileStorageService.saveFile(picture, "profiles");
        user.setProfilePictureUrl(pictureUrl);

        User updatedUser = userRepository.save(user);
        return mapToUserResponse(updatedUser);
    }

    @Transactional(readOnly = true)
    public Page<UserResponseDTO> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable).map(this::mapToUserResponse);
    }

    @Transactional
    public UserResponseDTO toggleUserRole(UUID userId, String principal) {
        User currentUser = findUserByPrincipal(principal);
        if (currentUser.getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot change your own role");
        }

        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        targetUser.setRole(targetUser.getRole() == Role.ADMIN ? Role.USER : Role.ADMIN);

        User updatedUser = userRepository.save(targetUser);
        return mapToUserResponse(updatedUser);
    }

    @Transactional
    public void deleteUser(UUID userId, String principal) {
        User currentUser = findUserByPrincipal(principal);
        if (currentUser.getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot delete your own account");
        }

        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        userRepository.delete(targetUser);
    }

    private User findUserByPrincipal(String principal) {
        if (principal == null || principal.isBlank()) {
            throw new ResourceNotFoundException("Authenticated user not found");
        }

        return userRepository.findByEmail(principal)
                .or(() -> userRepository.findByUsername(principal))
                .orElseThrow(() -> new ResourceNotFoundException("User not found for principal: " + principal));
    }

    private User findUserByEmail(String email) {
        if (email == null || email.isBlank()) {
            throw new ResourceNotFoundException("Authenticated user not found");
        }

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found for email: " + email));
    }

    private UserResponseDTO mapToUserResponse(User user) {
        String profilePictureUrl = StringUtils.hasText(user.getProfilePictureUrl())
                ? user.getProfilePictureUrl()
                : DEFAULT_PROFILE_PICTURE_URL;

        return UserResponseDTO.builder()
                .id(user.getId())
                .username(user.getProfileUsername())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .bio(user.getBio())
                .profilePictureUrl(profilePictureUrl)
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
