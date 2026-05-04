package com.biblonova.backend.entity;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "ai_config")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AiConfig {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT")
    private String apiKey;

    @Builder.Default
    @Column(nullable = false)
    @JsonAlias({"model", "model_name"})
    private String modelName = "gemini-2.5-flash";

    @Column(columnDefinition = "TEXT")
    @JsonProperty("systemPrompt")
    @JsonAlias({"system_prompt", "systemInstructions"})
    private String systemPrompt;

    @Builder.Default
    @Column(nullable = false)
    private Double temperature = 0.7;
}
