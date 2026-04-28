package com.biblonova.backend.service;

import com.biblonova.backend.dto.response.ChatResponse;
import com.biblonova.backend.entity.AiConfig;
import com.biblonova.backend.entity.Book;
import com.biblonova.backend.repository.AiConfigRepository;
import com.biblonova.backend.repository.BookRepository;
import com.google.genai.Client;
import com.google.genai.errors.ApiException;
import com.google.genai.types.Content;
import com.google.genai.types.GenerateContentConfig;
import com.google.genai.types.GenerateContentResponse;
import com.google.genai.types.Part;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatService {
    private static final String DEFAULT_MODEL_NAME = "gemini-2.5-flash";
    private static final double DEFAULT_TEMPERATURE = 0.7;
    private static final String MISSING_API_KEY_MESSAGE = "Veuillez configurer votre cle API dans le dashboard Admin";
    private static final String GEMINI_ERROR_MESSAGE = "Erreur de connexion a Gemini. Verifiez vos quotas et votre cle API.";
    private static final String GEMINI_OVERLOADED_MESSAGE = "Le serveur est surcharge, reessayez dans quelques secondes";
    private static final int MAX_RETRIES = 1;
    private static final long RETRY_DELAY_MS = 500L;

    private final AiConfigRepository aiConfigRepository;
    private final BookRepository bookRepository;

    public ChatResponse generateResponse(String message) {
        AiConfig config = aiConfigRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("AI non configuree"));

        String apiKey = config.getApiKey();
        if (apiKey == null || apiKey.trim().isEmpty()) {
            throw new IllegalArgumentException(MISSING_API_KEY_MESSAGE);
        }

        String modelName = config.getModelName();
        if (modelName == null || modelName.trim().isEmpty()) {
            modelName = DEFAULT_MODEL_NAME;
        }
        double temperature = config.getTemperature() == null ? DEFAULT_TEMPERATURE : config.getTemperature();

        GenerateContentConfig.Builder configBuilder = GenerateContentConfig.builder()
                .temperature((float) temperature);

        if (config.getSystemPrompt() != null && !config.getSystemPrompt().isBlank()) {
            Content systemInstruction = Content.builder()
                    .role("system")
                    .parts(Part.fromText(config.getSystemPrompt()))
                    .build();
            configBuilder.systemInstruction(systemInstruction);
        }

        GenerateContentConfig requestConfig = configBuilder.build();

        List<Book> books = bookRepository.findAll();
        String catalogString = books.stream()
                .map(book -> "- " + book.getTitle())
                .collect(Collectors.joining("\n"));
        
        String augmentedMessage = "Use the following catalog to reason through the user's request. Only recommend books that actually exist in this list.\n\n"
                + "--- Library Catalog ---\n"
                + catalogString + "\n"
                + "-----------------------\n\n"
                + "User Question: " + message;

        int attempt = 0;
        while (true) {
            try (Client client = Client.builder()
                    .apiKey(apiKey.trim())
                    .vertexAI(false)
                    .build()) {
                GenerateContentResponse response = client.models.generateContent(modelName, augmentedMessage, requestConfig);
                String reply = response.text();
                return ChatResponse.builder().reply(reply).build();
            } catch (ApiException e) {
                if (e.code() == 503 && attempt < MAX_RETRIES) {
                    attempt++;
                    sleepQuietly(RETRY_DELAY_MS);
                    continue;
                }
                if (e.code() == 503) {
                    return new ChatResponse(GEMINI_OVERLOADED_MESSAGE);
                }
                log.error("Erreur API Gemini 3 : code {} - {}", e.code(), e.message());
                return new ChatResponse(GEMINI_ERROR_MESSAGE);
            } catch (Exception e) {
                log.error("Details de l'erreur Google AI : {}", e.getMessage());
                return new ChatResponse(GEMINI_ERROR_MESSAGE);
            }
        }
    }

    private void sleepQuietly(long delayMs) {
        try {
            Thread.sleep(delayMs);
        } catch (InterruptedException ignored) {
            Thread.currentThread().interrupt();
        }
    }
}
