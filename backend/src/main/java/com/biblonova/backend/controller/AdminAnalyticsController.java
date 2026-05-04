package com.biblonova.backend.controller;

import com.biblonova.backend.dto.response.GenreStat;
import com.biblonova.backend.dto.response.SummaryStats;
import com.biblonova.backend.dto.response.UserGrowthStat;
import com.biblonova.backend.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/analytics")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminAnalyticsController {
    
    private final AnalyticsService analyticsService;

    @GetMapping("/genres")
    public ResponseEntity<List<GenreStat>> getGenreDistribution() {
        return ResponseEntity.ok(analyticsService.getGenreDistribution());
    }

    @GetMapping("/user-growth")
    public ResponseEntity<List<UserGrowthStat>> getUserGrowth() {
        return ResponseEntity.ok(analyticsService.getUserGrowth());
    }

    @GetMapping("/summary")
    public ResponseEntity<SummaryStats> getSummaryStats() {
        return ResponseEntity.ok(analyticsService.getGeneralStats());
    }
}
