package com.biblonova.backend.dto.response;

import com.biblonova.backend.entity.ReadingHistory;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReadingHistoryStatusDTO {
    private ReadingHistory.ReadingStatus status;
    private Integer lastReadPage;
}
