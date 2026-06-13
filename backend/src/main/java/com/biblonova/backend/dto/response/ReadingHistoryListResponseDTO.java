package com.biblonova.backend.dto.response;

import com.biblonova.backend.entity.Book;
import com.biblonova.backend.entity.ReadingHistory;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReadingHistoryListResponseDTO {
    private Book book;
    private ReadingHistory.ReadingStatus status;
    private Integer lastReadPage;
}
