package com.biblonova.backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookRequestDto {
    private String title;
    private String description;
    private String isbn;
    private LocalDate publicationDate;
    private List<Long> authorIds;
    private List<Long> categoryIds;
}
