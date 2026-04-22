package com.biblonova.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthorRequestDTO {

    @NotBlank(message = "Full name is mandatory")
    private String fullName;

    private String bio;
}
