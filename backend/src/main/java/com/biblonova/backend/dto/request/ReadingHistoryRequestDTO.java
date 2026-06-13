package com.biblonova.backend.dto.request;

import com.biblonova.backend.entity.ReadingHistory;
import lombok.Data;
import java.util.UUID;

@Data
public class ReadingHistoryRequestDTO {
    private UUID bookId;
    private ReadingHistory.ReadingStatus status;
    private Integer lastReadPage;
}
