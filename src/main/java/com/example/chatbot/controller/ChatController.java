package com.example.chatbot.controller;

import com.example.chatbot.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@CrossOrigin
public class ChatController {

    @Autowired
    private ChatService chatService;
    @GetMapping("/something")
    public String doSomething() {
        return "done";
    }
    @PostMapping("/chat")
    public Map<String, String> chat(@RequestBody Map<String, String> request) {

        String message = request.get("message");

        // 🔥 REAL GROQ RESPONSE
        String reply = chatService.getResponse(message);

        Map<String, String> response = new HashMap<>();
        response.put("reply", reply);

        return response;
    }

}