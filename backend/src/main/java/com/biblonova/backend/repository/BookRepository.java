package com.biblonova.backend.repository;

import com.biblonova.backend.entity.Book;
import com.biblonova.backend.dto.response.GenreStat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface BookRepository extends JpaRepository<Book, UUID> {
    
    @Query("SELECT new com.biblonova.backend.dto.response.GenreStat(c.name, COUNT(b)) FROM Book b JOIN b.categories c GROUP BY c.name")
    List<GenreStat> countBooksByCategory();
}

