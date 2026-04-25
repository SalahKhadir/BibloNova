package com.biblonova.backend.service;

import com.biblonova.backend.entity.AiConfig;
import com.biblonova.backend.repository.AiConfigRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AiConfigService {

    private final AiConfigRepository aiConfigRepository;

    @Transactional(readOnly = true)
    public AiConfig getConfig() {
        return aiConfigRepository.findFirstByOrderByIdAsc()
                .orElseGet(this::buildDefaultConfig);
    }

    @Transactional
    public AiConfig saveConfig(AiConfig payload) {
        AiConfig config = aiConfigRepository.findFirstByOrderByIdAsc()
                .orElseGet(AiConfig::new);

        config.setApiKey(payload.getApiKey() == null ? "" : payload.getApiKey().trim());
        config.setModelName(payload.getModelName() == null || payload.getModelName().isBlank()
                ? "gemini-1.5-flash"
                : payload.getModelName().trim());
        config.setSystemPrompt(payload.getSystemPrompt());
        config.setTemperature(payload.getTemperature() == null ? 0.7 : payload.getTemperature());

        return aiConfigRepository.save(config);
    }

    private AiConfig buildDefaultConfig() {
        return AiConfig.builder()
                .apiKey("")
                .modelName("gemini-1.5-flash")
                .temperature(0.7)
                .build();
    }
}
