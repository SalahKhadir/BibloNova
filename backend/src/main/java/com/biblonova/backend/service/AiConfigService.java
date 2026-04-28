package com.biblonova.backend.service;

import com.biblonova.backend.entity.AiConfig;
import com.biblonova.backend.repository.AiConfigRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AiConfigService {

    private final AiConfigRepository aiConfigRepository;

    @Transactional(readOnly = true)
    public AiConfig getConfig() {
        return aiConfigRepository.findFirstByOrderByIdAsc()
                .orElseGet(this::buildDefaultConfig);
    }

    @Transactional
    public AiConfig saveConfig(AiConfig payload) {
        AiConfig existing = aiConfigRepository.findById(1L)
                .orElseGet(() -> aiConfigRepository.findFirstByOrderByIdAsc()
                        .orElseGet(AiConfig::new));

        if (payload.getApiKey() != null) existing.setApiKey(payload.getApiKey());
        if (payload.getModelName() != null) existing.setModelName(payload.getModelName());
        if (payload.getSystemPrompt() != null) existing.setSystemPrompt(payload.getSystemPrompt());
        if (payload.getTemperature() != null) existing.setTemperature(payload.getTemperature());

        log.info("Sauvegarde du System Prompt : {}", payload.getSystemPrompt());

        return aiConfigRepository.saveAndFlush(existing);
    }

    private AiConfig buildDefaultConfig() {
        return AiConfig.builder()
                .apiKey("")
                .modelName("gemini-2.5-flash")
                .temperature(0.7)
                .build();
    }
}
