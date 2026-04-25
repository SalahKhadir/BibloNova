package com.biblonova.backend.config;

import com.biblonova.backend.entity.AiConfig;
import com.biblonova.backend.service.AiConfigService;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Lazy;
import org.springframework.context.annotation.Primary;

@Configuration
@RequiredArgsConstructor
public class AiChatClientConfig {

    private final AiConfigService aiConfigService;

    @Bean
    @Primary
    @Lazy
    public ChatClient chatClient(ObjectProvider<ChatModel> chatModelProvider) {
        AiConfig config = aiConfigService.getConfig();
        applyDynamicProperties(config);

        ChatModel chatModel = chatModelProvider.getIfAvailable();
        if (chatModel == null) {
            throw new IllegalStateException("No ChatModel bean available. Check Spring AI Vertex Gemini setup.");
        }

        ChatClient.Builder builder = ChatClient.builder(chatModel);
        if (config.getSystemPrompt() != null && !config.getSystemPrompt().isBlank()) {
            builder = builder.defaultSystem(config.getSystemPrompt());
        }

        return builder.build();
    }

    private void applyDynamicProperties(AiConfig config) {
        String apiKey = config.getApiKey() == null ? "" : config.getApiKey().trim();
        String modelName = config.getModelName() == null || config.getModelName().isBlank()
                ? "gemini-1.5-flash"
                : config.getModelName().trim();
        Double temperature = config.getTemperature() == null ? 0.7 : config.getTemperature();

        System.setProperty("spring.ai.vertex.ai.gemini.api-key", apiKey);
        System.setProperty("spring.ai.vertex.ai.gemini.chat.options.model", modelName);
        System.setProperty("spring.ai.vertex.ai.gemini.chat.options.temperature", temperature.toString());
        System.setProperty("GOOGLE_API_KEY", apiKey);
    }
}
