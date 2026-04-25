package com.biblonova.backend.service;

import com.biblonova.backend.dto.request.LoginRequest;
import com.biblonova.backend.dto.request.RegisterRequest;
import com.biblonova.backend.dto.response.AuthResponse;
import com.biblonova.backend.entity.Role;
import com.biblonova.backend.entity.User;
import com.biblonova.backend.repository.UserRepository;
import com.biblonova.backend.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String DEFAULT_PROFILE_PICTURE_URL = "uploads/profiles/DefaultAvatar.png";

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        if (repository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already in use");
        }
        if (repository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already in use");
        }

        String profilePictureUrl = StringUtils.hasText(request.getProfilePictureUrl())
                ? request.getProfilePictureUrl()
                : DEFAULT_PROFILE_PICTURE_URL;

        var user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .profilePictureUrl(profilePictureUrl)
                .bio(request.getBio())
                .role(Role.USER) // Default role
                .build();

        var savedUser = repository.save(user);
        var jwtToken = jwtService.generateToken(savedUser);

        return AuthResponse.builder()
                .token(jwtToken)
                .id(savedUser.getId())
                .username(savedUser.getProfileUsername())
                .email(savedUser.getEmail())
                .firstName(savedUser.getFirstName())
                .lastName(savedUser.getLastName())
                .profilePictureUrl(savedUser.getProfilePictureUrl())
                .role(savedUser.getRole())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = repository.findByEmail(request.getEmail())
                .orElseThrow();
        var jwtToken = jwtService.generateToken(user);

        return AuthResponse.builder()
                .token(jwtToken)
                .id(user.getId())
                .username(user.getProfileUsername())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .profilePictureUrl(user.getProfilePictureUrl())
                .role(user.getRole())
                .build();
    }
}
