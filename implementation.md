# SentinelAI Fusion — Implementation Plan

> NOTE: Refer to the attached SentinelAI Fusion Prototype Documentation for full context before executing.

---

## 🎯 Objective
Build a working prototype of a unified AI-powered cyber threat intelligence platform that detects phishing using multi-modal AI and provides explainability, intelligence enrichment, and chatbot interaction.

---

## 🧩 PHASE 1 — CORE SETUP (Hrs 0–3)

### Tasks
- Initialize monorepo (backend + frontend)
- Setup FastAPI backend
- Setup React + shadcn frontend
- Configure Docker + environment variables
- Setup PostgreSQL + basic schema

### Deliverables
- Running API server
- Basic frontend UI
- DB connected

---

## 🧠 PHASE 2 — CORE DETECTION ENGINE (Hrs 3–10)

### Tasks
- Implement NLP Intent Analyzer (use pretrained transformer)
- Implement URL Risk Scorer (feature extraction + model)
- Implement Header Analyzer (basic rules + anomalies)
- Stub Visual Model (mock or simplified similarity)

### Fusion
- Build fusion engine (weighted scoring logic)
- Output unified threat score

### Deliverables
- `/analyze` endpoint working
- Returns threat score + model breakdown

---

## 🌐 PHASE 3 — INTELLIGENCE LAYER (Hrs 10–16)

### Tasks
- Integrate threat feeds (mock or static dataset)
- Build basic knowledge graph (Neo4j or in-memory)
- Map relationships (URL → campaign → actor)

### Deliverables
- Threat enrichment in API response
- Graph visualization data ready

---

## 🤖 PHASE 4 — PLATFORM + CHAT (Hrs 16–20)

### Tasks
- Implement RAG chatbot (LLM + vector DB)
- Build dashboard UI:
  - Threat score view
  - Model breakdown
- Create Chat UI (SentinelChat)

### Deliverables
- Chat working with real data
- Dashboard showing analysis

---

## 🔗 PHASE 5 — INTEGRATION (Hrs 20–23)

### Tasks
- Connect all layers:
  - Detection → Intelligence → Chat
- Add explainability:
  - Simple SHAP or feature explanation
  - LLM narrative generation
- Add API flows

### Deliverables
- End-to-end working system
- Real-time response flow

---

## 🚀 PHASE 6 — POLISH & DEMO (Hrs 23–25)

### Tasks
- Improve UI (colors, animations, clarity)
- Add demo data
- Optimize response time
- Prepare demo script

### Deliverables
- Demo-ready product
- Stable flow
- Backup recording

---

## ⚙️ PRIORITY ORDER (CRITICAL)

1. Core Detection (Layer 2)
2. Chatbot (Layer 5)
3. Intelligence (Layer 3)
4. UI polish
5. Behavioral/Fraud (optional)

---

## ⚠️ FALLBACK STRATEGY

- If time is limited:
  - Mock visual model
  - Use static threat intel
  - Use simple rule-based behavioral logic

---

## 🎯 SUCCESS CRITERIA

- Input email/URL → Output threat score
- Explanation visible
- Chatbot answers queries
- UI is interactive