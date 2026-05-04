package com.biblonova.backend.dto.response;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class ReviewResponseDTO {
    private UUID id;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;
    private UserSummaryDTO user;

    @Data
    @Builder
    public static class UserSummaryDTO {
        private String username;
        private String profilePictureUrl;
    }
}
