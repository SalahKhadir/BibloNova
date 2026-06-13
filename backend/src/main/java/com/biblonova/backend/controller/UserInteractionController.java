package com.biblonova.backend.controller;

import com.biblonova.backend.dto.request.ReadingHistoryRequestDTO;
import com.biblonova.backend.dto.request.ReviewRequestDTO;
import com.biblonova.backend.dto.response.FavoriteStatusDTO;
import com.biblonova.backend.dto.response.ReadingHistoryListResponseDTO;
import com.biblonova.backend.dto.response.ReadingHistoryStatusDTO;
import com.biblonova.backend.dto.response.ReviewResponseDTO;
import com.biblonova.backend.entity.Book;
import com.biblonova.backend.entity.ReadingHistory;
import com.biblonova.backend.entity.Review;
import com.biblonova.backend.service.UserInteractionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UserInteractionController {

    private final UserInteractionService userInteractionService;

    // --- Reviews ---

    @GetMapping("/reviews/book/{bookId}")
    public ResponseEntity<List<ReviewResponseDTO>> getReviewsForBook(@PathVariable UUID bookId) {
        List<Review> reviews = userInteractionService.getReviewsByBookId(bookId);
        List<ReviewResponseDTO> response = reviews.stream().map(review -> ReviewResponseDTO.builder()
                .id(review.getId())
                .rating(review.getRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .user(ReviewResponseDTO.UserSummaryDTO.builder()
                        .username(review.getUser().getProfileUsername())
                        .profilePictureUrl(review.getUser().getProfilePictureUrl())
                        .build())
                .build()).collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reviews")
    public ResponseEntity<ReviewResponseDTO> addReview(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody ReviewRequestDTO request) {
        Review review = userInteractionService.addReview(
                userDetails.getUsername(), request.getBookId(), request.getRating(), request.getComment());
        
        ReviewResponseDTO response = ReviewResponseDTO.builder()
                .id(review.getId())
                .rating(review.getRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .user(ReviewResponseDTO.UserSummaryDTO.builder()
                        .username(review.getUser().getProfileUsername())
                        .profilePictureUrl(review.getUser().getProfilePictureUrl())
                        .build())
                .build();
        return ResponseEntity.ok(response);
    }

    // --- Favorites ---

    @GetMapping("/users/favorites")
    public ResponseEntity<List<Book>> getFavorites(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(userInteractionService.getUserFavorites(userDetails.getUsername()));
    }

    @GetMapping("/users/profile/stats")
    public ResponseEntity<com.biblonova.backend.dto.response.UserStatsResponseDTO> getProfileStats(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(userInteractionService.getUserStats(userDetails.getUsername()));
    }

    @GetMapping("/users/favorites/{bookId}/status")
    public ResponseEntity<FavoriteStatusDTO> getFavoriteStatus(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable UUID bookId) {
        boolean isFavorite = userInteractionService.isFavorite(userDetails.getUsername(), bookId);
        return ResponseEntity.ok(new FavoriteStatusDTO(isFavorite));
    }

    @PostMapping("/users/favorites/{bookId}")
    public ResponseEntity<Void> addFavorite(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable UUID bookId) {
        userInteractionService.addFavorite(userDetails.getUsername(), bookId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/users/favorites/{bookId}")
    public ResponseEntity<Void> removeFavorite(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable UUID bookId) {
        userInteractionService.removeFavorite(userDetails.getUsername(), bookId);
        return ResponseEntity.ok().build();
    }

    // --- Reading History ---

    @GetMapping("/users/reading-history")
    public ResponseEntity<List<ReadingHistoryListResponseDTO>> getReadingHistory(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<ReadingHistory> historyList = userInteractionService.getUserReadingHistoryList(userDetails.getUsername());
        List<ReadingHistoryListResponseDTO> response = historyList.stream()
                .map(h -> new ReadingHistoryListResponseDTO(h.getBook(), h.getStatus(), h.getLastReadPage()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/users/reading-history/{bookId}/status")
    public ResponseEntity<ReadingHistoryStatusDTO> getReadingHistoryStatus(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable UUID bookId) {
        ReadingHistory history = userInteractionService.getReadingHistory(userDetails.getUsername(), bookId);
        if (history != null) {
            return ResponseEntity.ok(new ReadingHistoryStatusDTO(history.getStatus(), history.getLastReadPage()));
        }
        return ResponseEntity.ok(new ReadingHistoryStatusDTO(null, null));
    }

    @PostMapping("/users/reading-history")
    public ResponseEntity<Void> updateReadingHistory(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody ReadingHistoryRequestDTO request) {
        userInteractionService.updateReadingStatus(userDetails.getUsername(), request.getBookId(), request.getStatus(), request.getLastReadPage());
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/users/reading-history/{bookId}")
    public ResponseEntity<Void> deleteReadingHistory(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable UUID bookId) {
        userInteractionService.deleteReadingHistory(userDetails.getUsername(), bookId);
        return ResponseEntity.ok().build();
    }
}
