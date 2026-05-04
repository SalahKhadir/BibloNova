package com.biblonova.backend.controller;

import com.biblonova.backend.entity.AiConfig;
import com.biblonova.backend.service.AiConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/ai-config")
@RequiredArgsConstructor
public class AdminAiController {

    private final AiConfigService aiConfigService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AiConfig> getAiConfig() {
        return ResponseEntity.ok(aiConfigService.getConfig());
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AiConfig> updateAiConfig(@RequestBody AiConfig aiConfig) {
        return ResponseEntity.ok(aiConfigService.saveConfig(aiConfig));
    }
}
