# 📚 BiblioNova: Intelligent Digital Library Ecosystem

![BiblioNova Logo](./frontend/public/BibloNova_LogoNOBG.png)

**BiblioNova** is a next-generation, full-stack digital library platform designed for an elite reading experience. It combines a robust **Java Spring Boot** backend with a high-performance **React** frontend, powered by **Gemini 2.5 Flash** for personalized AI interactions and smart recommendations.

---

## 🚀 The Tech Stack (Infrastructure Lead Edition)

### 🏗️ Backend (The Fortress)
- **Java 17 & Spring Boot 3.x**: Core ecosystem.
- **Spring Security & JWT**: Stateless authentication with role-based access control (USER/ADMIN).
- **Spring Data JPA & MySQL**: Persistent data management with complex JPQL aggregations for analytics.
- **Google GenAI SDK**: Advanced integration with **Gemini 2.5 Flash** for RAG and Fine-Tuning.
- **Lombok & SLF4J**: Clean code and structured infrastructure logging.

### 🎨 Frontend (The Experience)
- **React 18**: Component-based architecture using modern Hooks and Context API.
- **Tailwind CSS**: Premium dark-theme UI with a signature "Biblio Red" aesthetic.
- **Chart.js**: Real-time Business Intelligence (BI) dashboards for admins.
- **React-PDF-Viewer**: Integrated e-book reading environment.
- **Axios**: Promised-based HTTP client for seamless API synchronization.

---

## 🧠 Key Intelligent Features

### 🤖 BibloBot (RAG & Persona)
The library's resident AI assistant. Unlike generic bots, BibloBot uses **Retrieval-Augmented Generation (RAG)** to "read" the library database before answering. It provides context-aware book summaries, availability checks, and literature advice based on real catalog data.

### ✨ AI Personalization Engine
Uses Gemini 2.5 to analyze a user's `FavoriteBooks` and `ReadHistory` to suggest the **"Top 3 Next Reads,"** providing a personalized reasoning for every suggestion.

### 📊 Business Intelligence Dashboard
A comprehensive analytics suite for administrators featuring:
- **Genre Distribution**: Doughnut charts showing catalog density.
- **User Growth**: Line charts with gradient fills tracking registration trends.
- **KPI Cards**: Real-time counters for library health metrics.

---

## 🛠️ Project Structure

```text
SalahKhadir-BibloNova/
├── backend/                # Spring Boot Microservice
│   ├── src/main/java/      # MVC Architecture (Controller, Service, Entity, DTO)
│   ├── security/           # JWT Filters & Security Config
│   └── resources/          # Application Properties & AI Config
└── frontend/               # React SPA
    ├── src/components/     # Reusable Fragments (Admin/Book/Chat/Layout)
    ├── src/pages/          # Dynamic Views (Auth, Profile, Reader, Analytics)
    └── tailwind.config.js  # Signature Dark Theme Definition
