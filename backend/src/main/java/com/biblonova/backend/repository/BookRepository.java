package com.biblonova.backend.repository;

import com.biblonova.backend.entity.Book;
import com.biblonova.backend.dto.response.GenreStat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;
import org.springframework.data.repository.query.Param;

@Repository
public interface BookRepository extends JpaRepository<Book, UUID> {
    
    @Query("SELECT new com.biblonova.backend.dto.response.GenreStat(c.name, COUNT(b)) FROM Book b JOIN b.categories c GROUP BY c.name")
    List<GenreStat> countBooksByCategory();

    @Query("SELECT DISTINCT b FROM Book b " +
           "LEFT JOIN b.authors a " +
           "WHERE LOWER(b.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(b.isbn) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(a.fullName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Book> searchAdminBooks(@Param("keyword") String keyword);
}
