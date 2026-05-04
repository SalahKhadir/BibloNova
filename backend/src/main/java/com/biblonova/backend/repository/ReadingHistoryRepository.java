package com.biblonova.backend.repository;

import com.biblonova.backend.entity.ReadingHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ReadingHistoryRepository extends JpaRepository<ReadingHistory, UUID> {
    Optional<ReadingHistory> findByUserIdAndBookId(UUID userId, UUID bookId);
    void deleteByUserIdAndBookId(UUID userId, UUID bookId);
    java.util.List<ReadingHistory> findByUserId(UUID userId);
    long countByUserIdAndStatus(UUID userId, ReadingHistory.ReadingStatus status);
    long countByStatus(ReadingHistory.ReadingStatus status);
    
    @Query("SELECT COUNT(DISTINCT r.user.id) FROM ReadingHistory r WHERE r.status = :status")
    long countDistinctUserByStatus(@Param("status") ReadingHistory.ReadingStatus status);
}
