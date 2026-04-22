package com.biblonova.backend.service;

import com.biblonova.backend.dto.request.BookRequest;
import com.biblonova.backend.dto.response.AuthorResponseDTO;
import com.biblonova.backend.dto.response.BookResponseDTO;
import com.biblonova.backend.dto.response.CategoryResponseDTO;
import com.biblonova.backend.entity.Author;
import com.biblonova.backend.entity.Book;
import com.biblonova.backend.entity.Category;
import com.biblonova.backend.exception.ResourceNotFoundException;
import com.biblonova.backend.repository.AuthorRepository;
import com.biblonova.backend.repository.BookRepository;
import com.biblonova.backend.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final CategoryRepository categoryRepository;
    private final FileStorageService fileStorageService;

    @Transactional
    public Book createBook(BookRequest request, MultipartFile pdfFile, MultipartFile coverImage) throws IOException {
        Book book = Book.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .isbn(request.getIsbn())
                .publicationDate(request.getPublicationDate())
                .build();

        if (pdfFile != null && !pdfFile.isEmpty()) {
            String pdfUrl = fileStorageService.storeFile(pdfFile, "books/pdfs");
            book.setPdfUrl(pdfUrl);
        }

        if (coverImage != null && !coverImage.isEmpty()) {
            String coverUrl = fileStorageService.storeFile(coverImage, "books/covers");
            book.setCoverImageUrl(coverUrl);
        }

        if (request.getAuthorIds() != null && !request.getAuthorIds().isEmpty()) {
            List<Author> authors = authorRepository.findAllById(request.getAuthorIds());
            book.setAuthors(authors);
        }

        if (request.getCategoryIds() != null && !request.getCategoryIds().isEmpty()) {
            List<Category> categories = categoryRepository.findAllById(request.getCategoryIds());
            book.setCategories(categories);
        }

        return bookRepository.save(book);
    }

    public Page<Book> getAllBooks(Pageable pageable) {
        return bookRepository.findAll(pageable);
    }

    public BookResponseDTO getBookById(UUID id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + id));

        return BookResponseDTO.builder()
                .id(book.getId())
                .title(book.getTitle())
                .description(book.getDescription())
                .isbn(book.getIsbn())
                .publicationDate(book.getPublicationDate())
                .pdfUrl(book.getPdfUrl())
                .coverImageUrl(book.getCoverImageUrl())
                .authors(book.getAuthors().stream()
                        .map(author -> new AuthorResponseDTO(author.getId(), author.getFullName()))
                        .toList())
                .categories(book.getCategories().stream()
                        .map(category -> new CategoryResponseDTO(category.getId(), category.getName()))
                        .toList())
                .build();
    }

    @Transactional
    public Book updateBook(UUID id, BookRequest request, MultipartFile pdfFile, MultipartFile coverImage) throws IOException {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + id));

        book.setTitle(request.getTitle());
        book.setDescription(request.getDescription());
        book.setIsbn(request.getIsbn());
        book.setPublicationDate(request.getPublicationDate());

        if (pdfFile != null && !pdfFile.isEmpty()) {
            String pdfUrl = fileStorageService.storeFile(pdfFile, "books/pdfs");
            book.setPdfUrl(pdfUrl);
        }

        if (coverImage != null && !coverImage.isEmpty()) {
            String coverUrl = fileStorageService.storeFile(coverImage, "books/covers");
            book.setCoverImageUrl(coverUrl);
        }

        if (request.getAuthorIds() != null) {
            List<Author> authors = authorRepository.findAllById(request.getAuthorIds());
            book.setAuthors(authors);
        }

        if (request.getCategoryIds() != null) {
            List<Category> categories = categoryRepository.findAllById(request.getCategoryIds());
            book.setCategories(categories);
        }

        return bookRepository.save(book);
    }

    @Transactional
    public void deleteBook(UUID id) {
        bookRepository.deleteById(id);
    }
}
