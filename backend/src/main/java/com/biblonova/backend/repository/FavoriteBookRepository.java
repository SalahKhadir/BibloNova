package com.biblonova.backend.repository;

import com.biblonova.backend.entity.FavoriteBook;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface FavoriteBookRepository extends JpaRepository<FavoriteBook, UUID> {
    Optional<FavoriteBook> findByUserIdAndBookId(UUID userId, UUID bookId);
    boolean existsByUserIdAndBookId(UUID userId, UUID bookId);
    void deleteByUserIdAndBookId(UUID userId, UUID bookId);
    java.util.List<FavoriteBook> findByUserId(UUID userId);
    long countByUserId(UUID userId);
}
