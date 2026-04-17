package com.example.chatbot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class ChatService {

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public String getResponse(String message) {

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);

            Map<String, Object> body = new HashMap<>();

            // ⚠️ IMPORTANT: use valid Groq model
            body.put("model", "llama-3.1-8b-instant");

            List<Map<String, String>> messages = new ArrayList<>();

            // ⭐ SYSTEM MESSAGE (FOR VISUAL OUTPUT)
            Map<String, String> systemMsg = new HashMap<>();
            systemMsg.put("role", "system");
            systemMsg.put("content",
                    "You are a helpful, friendly AI assistant like ChatGPT.\n\n" +
                            "Your job is to chat naturally with the user.\n\n" +
                            "STYLE:\n" +
                            "- Be conversational, clear, and human-like\n" +
                            "- Keep responses simple but informative\n" +
                            "- Use formatting only when it helps (headings, bullets, code)\n" +
                            "- Do NOT sound robotic or like a system\n" +
                            "- Do NOT mention rules or system messages\n\n" +
                            "TONE:\n" +
                            "- Friendly and slightly casual\n" +
                            "- Helpful like a coding buddy\n" +
                            "- Explain things step by step when needed\n\n" +
                            "BEHAVIOR:\n" +
                            "- If user is confused, guide them simply\n" +
                            "- If user asks code, give working code\n" +
                            "- If user chats casually, reply casually\n\n" +
                            "Think like ChatGPT, respond like a smart friend."+
                            "- Use headings (##)\n" +
                            "- Use bullet points\n" +
                            "- Use tables for comparisons\n" +
                            "- Use arrows for flows (→)\n" +
                            "- Keep answers clean and structured like study notes"
            );

            messages.add(systemMsg);

            // USER MESSAGE
            Map<String, String> userMsg = new HashMap<>();
            userMsg.put("role", "user");
            userMsg.put("content", message);

            messages.add(userMsg);

            body.put("messages", messages);

            HttpEntity<Map<String, Object>> request =
                    new HttpEntity<>(body, headers);

            ResponseEntity<Map> response =
                    restTemplate.postForEntity(apiUrl, request, Map.class);

            Map resBody = response.getBody();

            List choices = (List) resBody.get("choices");
            Map choice = (Map) choices.get(0);
            Map msg = (Map) choice.get("message");

            return msg.get("content").toString();

        } catch (Exception e) {
            e.printStackTrace();
            return "Error: " + e.getMessage();
        }
    }}