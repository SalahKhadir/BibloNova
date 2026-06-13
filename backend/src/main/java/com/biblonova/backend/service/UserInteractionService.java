package com.biblonova.backend.service;

import com.biblonova.backend.entity.Book;
import com.biblonova.backend.entity.FavoriteBook;
import com.biblonova.backend.entity.ReadingHistory;
import com.biblonova.backend.entity.Review;
import com.biblonova.backend.entity.User;
import com.biblonova.backend.repository.BookRepository;
import com.biblonova.backend.repository.FavoriteBookRepository;
import com.biblonova.backend.repository.ReadingHistoryRepository;
import com.biblonova.backend.repository.ReviewRepository;
import com.biblonova.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserInteractionService {

        private final FavoriteBookRepository favoriteBookRepository;
        private final ReadingHistoryRepository readingHistoryRepository;
        private final ReviewRepository reviewRepository;
        private final UserRepository userRepository;
        private final BookRepository bookRepository;

        @Transactional
        public FavoriteBook addFavorite(String email, UUID bookId) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));

                if (favoriteBookRepository.existsByUserIdAndBookId(user.getId(), bookId)) {
                        throw new IllegalStateException("Book is already in favorites.");
                }

                Book book = bookRepository.findById(bookId)
                                .orElseThrow(() -> new IllegalArgumentException("Book not found"));

                FavoriteBook favoriteBook = FavoriteBook.builder()
                                .user(user)
                                .book(book)
                                .build();

                return favoriteBookRepository.save(favoriteBook);
        }

        @Transactional
        public void removeFavorite(String email, UUID bookId) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));

                if (!favoriteBookRepository.existsByUserIdAndBookId(user.getId(), bookId)) {
                        throw new IllegalStateException("Book is not in favorites.");
                }
                favoriteBookRepository.deleteByUserIdAndBookId(user.getId(), bookId);
        }

        @Transactional
        public Review addReview(String email, UUID bookId, Integer rating, String comment) {
                if (rating == null || rating < 1 || rating > 5) {
                        throw new IllegalArgumentException("Rating must be between 1 and 5.");
                }

                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                Book book = bookRepository.findById(bookId)
                                .orElseThrow(() -> new IllegalArgumentException("Book not found"));

                Review review = Review.builder()
                                .user(user)
                                .book(book)
                                .rating(rating)
                                .comment(comment)
                                .build();

                return reviewRepository.save(review);
        }

        @Transactional
        public ReadingHistory updateReadingStatus(String email, UUID bookId, ReadingHistory.ReadingStatus status, Integer lastReadPage) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                Book book = bookRepository.findById(bookId)
                                .orElseThrow(() -> new IllegalArgumentException("Book not found"));

                ReadingHistory history = readingHistoryRepository.findByUserIdAndBookId(user.getId(), bookId)
                                .orElseGet(() -> ReadingHistory.builder()
                                                .user(user)
                                                .book(book)
                                                .build());

                if (status != null) {
                    history.setStatus(status);
                }
                if (lastReadPage != null) {
                    history.setLastReadPage(lastReadPage);
                }

                return readingHistoryRepository.save(history);
        }

        @Transactional
        public void deleteReadingHistory(String email, UUID bookId) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                readingHistoryRepository.deleteByUserIdAndBookId(user.getId(), bookId);
        }

        public boolean isFavorite(String email, UUID bookId) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                return favoriteBookRepository.existsByUserIdAndBookId(user.getId(), bookId);
        }

        public ReadingHistory getReadingHistory(String email, UUID bookId) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                return readingHistoryRepository.findByUserIdAndBookId(user.getId(), bookId)
                                .orElse(null);
        }

        public java.util.List<Review> getReviewsByBookId(UUID bookId) {
                return reviewRepository.findByBookId(bookId);
        }

        public java.util.List<Book> getUserFavorites(String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                return favoriteBookRepository.findByUserId(user.getId()).stream()
                                .map(FavoriteBook::getBook)
                                .collect(java.util.stream.Collectors.toList());
        }

        public java.util.List<ReadingHistory> getUserReadingHistoryList(String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                return readingHistoryRepository.findByUserId(user.getId());
        }

        public com.biblonova.backend.dto.response.UserStatsResponseDTO getUserStats(String email) {
                User user = userRepository.findByEmail(email)
                                .orElseThrow(() -> new IllegalArgumentException("User not found"));
                
                long favoritesCount = favoriteBookRepository.countByUserId(user.getId());
                long reviewsCount = reviewRepository.countByUserId(user.getId());
                long booksReadCount = readingHistoryRepository.countByUserIdAndStatus(user.getId(), ReadingHistory.ReadingStatus.READ);
                
                return com.biblonova.backend.dto.response.UserStatsResponseDTO.builder()
                                .favoritesCount(favoritesCount)
                                .reviewsCount(reviewsCount)
                                .booksReadCount(booksReadCount)
                                .build();
        }
}
