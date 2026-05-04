package com.biblonova.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserStatsResponseDTO {
    private long booksReadCount;
    private long reviewsCount;
    private long favoritesCount;
}
