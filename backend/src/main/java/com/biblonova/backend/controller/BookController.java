package com.biblonova.backend.controller;

import com.biblonova.backend.dto.request.BookRequest;
import com.biblonova.backend.dto.request.BookRequestDto;
import com.biblonova.backend.dto.response.BookResponseDTO;
import com.biblonova.backend.entity.Book;
import com.biblonova.backend.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Book> createBook(
            @RequestPart("book") BookRequestDto book,
            @RequestPart("coverImage") MultipartFile coverImage,
            @RequestPart("pdfFile") MultipartFile pdfFile) {
        try {
            BookRequest request = BookRequest.builder()
                    .title(book.getTitle())
                    .description(book.getDescription())
                    .isbn(book.getIsbn())
                    .publicationDate(book.getPublicationDate())
                    .authorIds(book.getAuthorIds())
                    .categoryIds(book.getCategoryIds())
                    .build();
            Book savedBook = bookService.createBook(request, pdfFile, coverImage);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedBook);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping
    public ResponseEntity<Page<Book>> getAllBooks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Page<Book> books = bookService.getAllBooks(PageRequest.of(page, size));
        return ResponseEntity.ok(books);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookResponseDTO> getBookById(
            @PathVariable UUID id,
            @org.springframework.security.core.annotation.AuthenticationPrincipal org.springframework.security.core.userdetails.UserDetails userDetails) {
        String email = userDetails != null ? userDetails.getUsername() : null;
        return ResponseEntity.ok(bookService.getBookById(id, email));
    }

    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Book> updateBook(
            @PathVariable UUID id,
            @RequestPart("book") BookRequestDto book,
            @RequestPart(value = "pdfFile", required = false) MultipartFile pdfFile,
            @RequestPart(value = "coverImage", required = false) MultipartFile coverImage) {
        try {
            BookRequest request = BookRequest.builder()
                    .title(book.getTitle())
                    .description(book.getDescription())
                    .isbn(book.getIsbn())
                    .publicationDate(book.getPublicationDate())
                    .authorIds(book.getAuthorIds())
                    .categoryIds(book.getCategoryIds())
                    .build();
            Book updatedBook = bookService.updateBook(id, request, pdfFile, coverImage);
            return ResponseEntity.ok(updatedBook);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteBook(@PathVariable UUID id) {
        bookService.deleteBook(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/admin/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<BookResponseDTO>> searchAdminBooks(@RequestParam(value = "q", required = false) String q) {
        List<BookResponseDTO> results = bookService.searchBooksForAdmin(q);
        return ResponseEntity.ok(results);
    }
}
