package com.biblonova.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookResponseDTO {
    private UUID id;
    private String title;
    private String description;
    private String isbn;
    private LocalDate publicationDate;
    private String pdfUrl;
    private String coverImageUrl;
    private List<AuthorResponseDTO> authors;
    private List<CategoryResponseDTO> categories;
    private Boolean isFavorite;
    private com.biblonova.backend.entity.ReadingHistory.ReadingStatus readingStatus;
    private Integer lastReadPage;
}
