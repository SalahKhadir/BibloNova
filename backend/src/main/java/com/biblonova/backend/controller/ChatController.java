package com.biblonova.backend.controller;

import com.biblonova.backend.dto.request.ChatRequest;
import com.biblonova.backend.dto.response.ChatResponse;
import com.biblonova.backend.service.ChatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import com.biblonova.backend.dto.response.RecommendationResponseDTO;
import java.util.List;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class ChatController {

    private static final String MISSING_API_KEY_MESSAGE = "Veuillez configurer votre cle API dans le dashboard Admin";

    private final ChatService chatService;

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@Valid @RequestBody ChatRequest request) {
        try {
            return ResponseEntity.ok(chatService.generateResponse(request.getMessage()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new ChatResponse(MISSING_API_KEY_MESSAGE));
        }
    }

    @GetMapping("/recommendations")
    public ResponseEntity<List<RecommendationResponseDTO>> getRecommendations(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(chatService.generateRecommendations(userDetails.getUsername()));
    }
}
