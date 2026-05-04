package com.biblonova.backend.service;

import com.biblonova.backend.dto.response.GenreStat;
import com.biblonova.backend.dto.response.SummaryStats;
import com.biblonova.backend.dto.response.UserGrowthStat;
import com.biblonova.backend.repository.BookRepository;
import com.biblonova.backend.repository.ReadingHistoryRepository;
import com.biblonova.backend.repository.ReviewRepository;
import com.biblonova.backend.repository.UserRepository;
import com.biblonova.backend.entity.ReadingHistory;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final ReviewRepository reviewRepository;
    private final ReadingHistoryRepository readingHistoryRepository;

    public List<GenreStat> getGenreDistribution() {
        return bookRepository.countBooksByCategory();
    }

    public List<UserGrowthStat> getUserGrowth() {
        List<Object[]> results = userRepository.countUserGrowth();
        return results.stream()
                .map(obj -> new UserGrowthStat((String) obj[0], ((Number) obj[1]).longValue()))
                .collect(Collectors.toList());
    }

    public SummaryStats getGeneralStats() {
        return SummaryStats.builder()
                .totalBooks(bookRepository.count())
                .totalUsers(userRepository.count())
                .currentlyReading(readingHistoryRepository.countDistinctUserByStatus(ReadingHistory.ReadingStatus.READING))
                .newReviews(reviewRepository.count()) // Defaulting to all reviews unless 'new' means something specific
                .build();
    }
}
