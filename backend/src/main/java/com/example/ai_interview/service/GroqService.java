package com.example.ai_interview.service;

import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class GroqService {

    private final String API_KEY = "YOUR_GROQ_API_KEY";

    private final String URL =
            "https://api.groq.com/openai/v1/chat/completions";

    public String getAIResponse(String question, String answer) {

        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(API_KEY);

        Map<String, Object> message = new HashMap<>();
        message.put("role", "user");

        message.put("content",
                "You are an interview evaluator.\n\n" +
                "Question: " + question + "\n" +
                "Answer: " + answer + "\n\n" +
                "Give:\n" +
                "1. Score out of 10\n" +
                "2. Short feedback\n" +
                "3. Improvement tips"
        );

        Map<String, Object> body = new HashMap<>();
        body.put("model", "llama-3.1-8b-instant");
        body.put("messages", List.of(message));

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response =
                    restTemplate.postForEntity(URL, request, String.class);

            return response.getBody();

        } catch (Exception e) {
            return "AI Error: " + e.getMessage();
        }
    }
}