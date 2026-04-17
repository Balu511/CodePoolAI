# CodePool AI 

A ChatGPT-like AI chatbot built using Spring Boot and Groq API.

---

## 🔥 Project Description

CodePool AI is a simple AI-powered chatbot that works like ChatGPT.  
It takes user input, sends it to a backend API built with Spring Boot, and returns AI-generated responses using Groq LLM.

---

## ✨ Features

- Real-time AI chat responses
- ChatGPT-style conversation flow
- Spring Boot REST API backend
- Groq API integration
- Simple and responsive frontend UI
- JSON-based communication between frontend and backend

---

## 🛠 Tech Stack

- Java
- Spring Boot
- HTML
- CSS
- JavaScript
- Groq API

---

## 📌 How it works

1. User types a message in the chat UI
2. Frontend sends request to Spring Boot backend
3. Backend processes request using Groq API
4. AI response is returned as JSON
5. Frontend displays response in chat window

---

## 🚀 API Endpoint
🔗 Connect with me

👉 LinkedIn: https://www.linkedin.com/in/erupothubalaji
POST `/chat`

Request:
```json
{
  "message": "Hello"
} 

Response:
{
  "reply": "Hi! How can I help you?"
}
