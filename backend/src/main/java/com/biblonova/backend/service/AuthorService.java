package com.biblonova.backend.service;

import com.biblonova.backend.dto.request.AuthorRequestDTO;
import com.biblonova.backend.dto.response.AuthorResponseDTO;
import com.biblonova.backend.entity.Author;
import com.biblonova.backend.repository.AuthorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthorService {
    private final AuthorRepository authorRepository;

    public AuthorResponseDTO saveAuthor(AuthorRequestDTO request) {
        Author author = Author.builder()
                .fullName(request.getFullName())
                .bio(request.getBio())
                .build();

        Author savedAuthor = authorRepository.save(author);
        return new AuthorResponseDTO(savedAuthor.getId(), savedAuthor.getFullName());
    }

    public List<AuthorResponseDTO> getAllAuthors() {
        return authorRepository.findAll().stream()
                .map(author -> new AuthorResponseDTO(author.getId(), author.getFullName()))
                .collect(Collectors.toList());
    }
}
