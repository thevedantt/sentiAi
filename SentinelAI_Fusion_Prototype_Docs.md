# SentinelAI Fusion — Prototype Documentation

> **Unified AI-Powered Cyber Threat Intelligence & Defense Platform**
> HackUp 2026 · Problem Statement PS-01 (Enhanced with PS-02 to PS-05)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Features Breakdown](#2-features-breakdown)
3. [Architecture Explanation](#3-architecture-explanation)
4. [Folder Structure](#4-folder-structure)
5. [API & Backend Flow](#5-api--backend-flow)
6. [UI/UX Description](#6-uiux-description)
7. [Datasets & Training Strategy](#7-datasets--training-strategy)
8. [Diagram & Visual Generation Prompts](#8-diagram--visual-generation-prompts)
9. [Evaluation Metrics Coverage](#9-evaluation-metrics-coverage)
10. [Future Improvements](#10-future-improvements)
11. [Deployment Guide](#11-deployment-guide)

---

## 1. Project Overview

### What is SentinelAI Fusion?

SentinelAI Fusion is a **unified, multi-layered cyber threat intelligence and defense platform** that addresses the full attack kill chain from phishing detection through credential compromise to financial fraud. Unlike point solutions, it interconnects five cybersecurity domains into a single intelligence mesh.

### The Core Problem

Modern cyber threats are interconnected. Phishing emails deliver malicious links, stolen credentials feed credential-stuffing bots, compromised accounts enable financial fraud, and all of it is coordinated through infrastructure traded on dark web forums. In 2025:

- 82.6% of phishing emails contained AI-generated content (KnowBe4)
- Malicious email attacks occurred every 19 seconds (Cofense)
- Remote access tool abuse exploded 900% by volume
- Existing siloed tools miss cross-domain correlations entirely

### Our Solution

A five-layer AI platform that:

1. Detects phishing via multi-modal fusion (NLP + URL + Visual + Metadata)
2. Enriches every detection with live threat intelligence and knowledge graph context
3. Correlates phishing signals with bot attacks and financial fraud
4. Provides natural language access to all security data via a chatbot
5. Automates response playbooks without human intervention

### Competitive Differentiation

| What Others Build | What We Build |
|---|---|
| Basic email text classifier | 4-model parallel fusion with adversarial robustness |
| URL blacklist checker | Dynamic knowledge graph mapping URL relationships to campaigns |
| Static dashboard | Natural language chatbot + interactive knowledge graph visualization |
| Single problem statement solution | Unified platform connecting all 5 PS domains |
| Opaque ML scores | SHAP + LLM-generated narratives for full explainability |

---

## 2. Features Breakdown

### Layer 1 — Ingestion & Preprocessing Engine

| Feature | Description |
|---|---|
| Email Parser | MIME parsing: extracts headers, body text (HTML + plain), embedded URLs, attachments, sender metadata |
| URL Analyzer | DNS resolution, WHOIS lookup, SSL certificate analysis, redirect chain traversal, headless browser rendering |
| Stream Processor | Apache Kafka pipeline for real-time ingestion at thousands of events/second with exactly-once semantics |
| Data Normalizer | Converts all inputs to unified threat event schema (STIX/TAXII compatible) |

### Layer 2 — Multi-Modal AI Detection Core (PS-01)

| Model | Input | Output |
|---|---|---|
| **Model A: NLP Intent Analyzer** | Email body text (HTML + plain) | `intent_score`, `detected_tactics`, `explanation_text` |
| **Model B: URL/Domain Risk Scorer** | URL string + domain features | `url_risk_score`, `feature_contributions` (SHAP values) |
| **Model C: Visual Brand Similarity Engine** | Rendered webpage screenshot | `brand_match_score`, `matched_brand`, `visual_similarity_heatmap` |
| **Model D: Header/Metadata Anomaly Detector** | Email headers + SPF/DKIM/DMARC | `metadata_anomaly_score`, `specific_flags` |
| **Fusion Engine** | All 4 model outputs | `unified_threat_score`, `confidence`, `dominant_signal` |

**Model A Details:**
- Architecture: Fine-tuned SecurityBERT / DistilBERT on phishing email corpus
- Detects: urgency manipulation, authority impersonation, emotional exploitation
- Training data: Nazario Phishing Corpus (~75K emails) + APWG eCrime corpus

**Model B Details:**
- Architecture: XGBoost + LightGBM ensemble on 150+ URL features
- Features: domain age, registrar reputation, lexical entropy, DNS record anomalies, SSL validity, redirect depth, hosting reputation
- Training data: Kaggle URL Dataset (~450K URLs) + PhishTank (~200K URLs)

**Model C Details:**
- Architecture: Siamese CNN (ResNet50 backbone) for brand similarity
- Library: 500+ commonly impersonated brand templates (logos, layouts, color schemes)
- Detects: visual clone sites that pass all text-based analysis

**Model D Details:**
- Architecture: Statistical anomaly detection on email metadata
- Checks: SPF/DKIM/DMARC validation, sender-receiver relationship history, sending time anomalies, routing path analysis

**Fusion Engine:**
- Learned attention-weighted ensemble
- Attention weights adapt per attack type (e.g., visual similarity weighted higher for brand impersonation)
- Target inference time: < 200ms on GPU

### Layer 3 — Threat Intelligence Enrichment (PS-05)

- **Threat Feed Aggregator:** MITRE ATT&CK, AlienVault OTX, PhishTank, abuse.ch (URLhaus, MalwareBazaar), VirusTotal, Shodan
- **NER IOC Extractor:** Named Entity Recognition model trained on cybersecurity corpora to extract indicators of compromise from unstructured text
- **Knowledge Graph:** Neo4j database mapping relationships between threat actors, campaigns, infrastructure (IPs, domains, certificates), MITRE ATT&CK tactics, and targets
- **Threat Correlation Engine:** Automatically enriches every detection with campaign context; escalates threat level when infrastructure overlaps with known APT campaigns

### Layer 4 — Behavioral & Attack Detection Module (PS-02 + PS-03)

- **Session Behavior Analyzer:** Monitors mouse movement entropy, keystroke dynamics, page scroll behavior, and click patterns to detect automated bot sessions (credential stuffing)
- **Credential Compromise Correlator:** Cross-references phishing targets with credential breach databases and dark web leak feeds
- **Financial Anomaly Bridge:** Correlates phishing detections with downstream transaction anomalies (unusual transfers, new payee additions) within a configurable time window
- **Adaptive Risk Scorer:** Dynamic risk score updated in real-time as new evidence arrives (not just at initial scan time)

### Layer 5 — Intelligence Interface & Operations Layer (PS-04)

- **SentinelChat:** RAG-based (Retrieval-Augmented Generation) natural language chatbot. Analysts query the entire platform in plain English. All responses grounded in actual platform data with citations — no hallucination
- **Threat Dashboard:** Real-time visualization with geographic attack origin maps, campaign timeline views, threat actor relationship graphs, organizational risk heatmaps
- **Automated Response Orchestration:** Pre-configured playbooks for email quarantine, URL blocking, account lockdown, MFA enforcement, SIEM alert generation — all triggerable via chatbot
- **Explainability Engine:** LLM-generated human-readable detection narratives + SHAP feature importance + visual similarity heatmaps for every detection

---

## 3. Architecture Explanation

```
┌─────────────────────────────────────────────────────────────────────┐
│                    SENTINELAI FUSION PLATFORM                       │
│                                                                     │
│  INPUT SOURCES                                                      │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────────────┐  │
│  │  Email  │  │   URL   │  │ Session │  │  Threat Intel Feeds │  │
│  │  (MIME) │  │ Request │  │  Data   │  │ OTX/PhishTank/abuse │  │
│  └────┬────┘  └────┬────┘  └────┬────┘  └──────────┬──────────┘  │
│       └────────────┴────────────┴─────────────────┬─┘             │
│                                                   │                │
│  LAYER 1: INGESTION ENGINE                        │                │
│  ┌────────────────────────────────────────────────▼────────┐      │
│  │  Email Parser │ URL Analyzer │ Kafka Stream │ Normalizer │      │
│  └────────────────────────────────────────────────┬────────┘      │
│                                                   │                │
│  LAYER 2: MULTI-MODAL AI CORE                     │                │
│  ┌────────────────────────────────────────────────▼────────┐      │
│  │  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌──────┐ │      │
│  │  │ NLP Model │  │ URL Model │  │Visual CNN │  │Header│ │      │
│  │  │(Sec-BERT) │  │(XGBoost) │  │(ResNet50) │  │Stats │ │      │
│  │  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘  └──┬───┘ │      │
│  │        └──────────────┴──────────────┴────────────┘     │      │
│  │                    FUSION ENGINE                         │      │
│  │              (Attention-weighted ensemble)               │      │
│  └────────────────────────────────────────────────┬────────┘      │
│                                                   │                │
│  LAYER 3: THREAT INTEL ENRICHMENT                 │                │
│  ┌────────────────────────────────────────────────▼────────┐      │
│  │  Feed Aggregator → NER IOC Extractor → Neo4j Graph      │      │
│  │  MITRE ATT&CK Mapping · Campaign Correlation Engine     │      │
│  └────────────────────────────────────────────────┬────────┘      │
│                                                   │                │
│  LAYER 4: BEHAVIORAL & FRAUD LAYER                │                │
│  ┌────────────────────────────────────────────────▼────────┐      │
│  │  Behavioral Biometrics · Credential Correlator           │      │
│  │  Financial Anomaly Bridge · Adaptive Risk Scorer        │      │
│  └────────────────────────────────────────────────┬────────┘      │
│                                                   │                │
│  LAYER 5: INTELLIGENCE INTERFACE                  │                │
│  ┌────────────────────────────────────────────────▼────────┐      │
│  │  SentinelChat (RAG LLM) │ Dashboard │ Playbooks │ SHAP  │      │
│  └──────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────┘
```

### Data Flow Summary

1. Email or URL submitted via API or dashboard
2. Kafka routes event to Layer 1 parsers
3. Parsed artifacts sent simultaneously to all 4 Layer 2 models (parallel)
4. Fusion engine combines scores with attention weights → unified threat score
5. Detection enriched with threat intel from Layer 3 knowledge graph
6. Layer 4 checks for correlated behavioral/financial anomalies
7. Layer 5 generates human-readable explanation; triggers appropriate playbook
8. Analyst can query all of the above via SentinelChat in natural language

---

## 4. Folder Structure

```
sentinelai-fusion/
├── backend/
│   ├── api/
│   │   ├── main.py                  # FastAPI app entry point
│   │   ├── routes/
│   │   │   ├── detection.py         # /analyze, /batch endpoints
│   │   │   ├── intelligence.py      # /threats, /campaigns, /graph endpoints
│   │   │   ├── chat.py              # /chat endpoint (RAG)
│   │   │   └── playbooks.py         # /respond, /quarantine endpoints
│   │   └── middleware/
│   │       ├── auth.py
│   │       └── rate_limiter.py
│   ├── models/
│   │   ├── nlp/
│   │   │   ├── intent_analyzer.py   # SecurityBERT fine-tuning & inference
│   │   │   ├── train_nlp.py
│   │   │   └── checkpoints/         # Pre-trained model weights
│   │   ├── url/
│   │   │   ├── url_feature_extractor.py  # 150+ URL features
│   │   │   ├── url_risk_scorer.py        # XGBoost + LightGBM ensemble
│   │   │   └── train_url.py
│   │   ├── visual/
│   │   │   ├── brand_templates/     # Brand screenshot library (500+ brands)
│   │   │   ├── siamese_cnn.py       # ResNet50 Siamese network
│   │   │   └── screenshot_renderer.py  # Headless browser integration
│   │   ├── header/
│   │   │   └── metadata_analyzer.py
│   │   └── fusion/
│   │       └── fusion_engine.py     # Attention-weighted ensemble
│   ├── intelligence/
│   │   ├── feed_aggregator.py       # MITRE, OTX, PhishTank, abuse.ch
│   │   ├── ner_extractor.py         # IOC Named Entity Recognition
│   │   ├── knowledge_graph.py       # Neo4j interface
│   │   └── correlation_engine.py
│   ├── behavioral/
│   │   ├── session_analyzer.py      # Behavioral biometrics
│   │   ├── credential_correlator.py
│   │   └── financial_bridge.py
│   ├── chat/
│   │   ├── rag_pipeline.py          # RAG with ChromaDB/FAISS
│   │   ├── llm_client.py            # OpenAI API / Ollama fallback
│   │   └── prompt_templates.py
│   ├── explainability/
│   │   ├── shap_explainer.py
│   │   └── narrative_generator.py   # LLM narrative generation
│   ├── ingestion/
│   │   ├── email_parser.py          # MIME parsing
│   │   ├── url_analyzer.py          # DNS, WHOIS, SSL, redirects
│   │   └── kafka_producer.py
│   ├── db/
│   │   ├── models.py                # PostgreSQL ORM models
│   │   └── timescale_client.py      # TimescaleDB for time-series
│   └── config/
│       ├── settings.py
│       └── logging.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard/
│   │   │   │   ├── ThreatMap.jsx    # Geographic attack origin map (D3)
│   │   │   │   ├── RiskHeatmap.jsx
│   │   │   │   └── CampaignTimeline.jsx
│   │   │   ├── Detection/
│   │   │   │   ├── EmailAnalyzer.jsx
│   │   │   │   ├── ScoreGauge.jsx
│   │   │   │   └── ExplanationCard.jsx
│   │   │   ├── KnowledgeGraph/
│   │   │   │   └── GraphViewer.jsx  # D3-based graph visualization
│   │   │   └── Chat/
│   │   │       └── SentinelChat.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Analyze.jsx
│   │   │   ├── Intelligence.jsx
│   │   │   └── ChatPage.jsx
│   │   ├── hooks/
│   │   ├── store/                   # Zustand state management
│   │   └── utils/
│   └── public/
├── data/
│   ├── raw/                         # Downloaded datasets (gitignored)
│   ├── processed/                   # Feature-engineered data
│   └── brand_templates/             # Brand screenshot library
├── notebooks/
│   ├── 01_eda_phishing_datasets.ipynb
│   ├── 02_nlp_model_training.ipynb
│   ├── 03_url_feature_analysis.ipynb
│   ├── 04_visual_similarity_testing.ipynb
│   └── 05_fusion_evaluation.ipynb
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── Dockerfile.ml
├── docker-compose.yml
├── docker-compose.prod.yml
├── requirements.txt
├── package.json
└── README.md
```

---

## 5. API & Backend Flow

### Core Detection Endpoint

```
POST /api/v1/analyze
Content-Type: application/json

{
  "type": "email",             // "email" | "url"
  "content": "...",            // Raw email string or URL
  "metadata": {
    "sender_ip": "...",
    "received_headers": [...],
    "session_id": "..."        // Optional: for behavioral analysis
  }
}

Response:
{
  "threat_id": "uuid",
  "unified_threat_score": 0.94,
  "confidence": "HIGH",
  "classification": "PHISHING",
  "model_scores": {
    "nlp_intent_score": 0.91,
    "url_risk_score": 0.97,
    "visual_brand_score": 0.89,
    "metadata_anomaly_score": 0.88
  },
  "dominant_signal": "url_risk",
  "detected_tactics": ["urgency_manipulation", "authority_impersonation"],
  "threat_intelligence": {
    "campaign_id": "CAMP-2026-1847",
    "threat_actor": "FIN7",
    "related_domains": [...],
    "mitre_techniques": ["T1566.001", "T1078"]
  },
  "explanation": "This email was flagged because (1) the sender domain was registered 2 days ago...",
  "shap_values": { ... },
  "recommended_action": "QUARANTINE",
  "processing_time_ms": 187
}
```

### Chat Endpoint

```
POST /api/v1/chat
{
  "query": "Show me all phishing attempts targeting our finance team in the last 24 hours",
  "context": { "org_id": "...", "session_id": "..." }
}

Response:
{
  "response": "In the last 24 hours, 14 phishing emails targeting your finance team were detected...",
  "sources": [...],
  "suggested_actions": [...]
}
```

### Playbook Trigger

```
POST /api/v1/respond
{
  "threat_id": "uuid",
  "action": "quarantine_campaign",
  "parameters": { "enforce_mfa": true, "notify_users": true }
}
```

### Backend Processing Flow

```
Request → FastAPI → Kafka Producer
                           ↓
                    Kafka Topic: raw_events
                           ↓
              ┌─────────────────────────────┐
              │         Layer 1             │
              │   Email Parser / URL Analyzer│
              └──────────────┬──────────────┘
                             │ STIX event
              ┌──────────────┴──────────────┐
              │   Parallel inference via    │
              │   async task queue (Celery) │
              ├──────────────┬──────────────┤
              │Model A│B│C│D  (parallel)    │
              └──────────────┴──────────────┘
                             │ model outputs
              ┌──────────────┴──────────────┐
              │       Fusion Engine         │
              │  Attention-weighted ensemble│
              └──────────────┬──────────────┘
                             │ threat score
              ┌──────────────┴──────────────┐
              │   Threat Intel Enrichment   │
              │   Neo4j correlation lookup  │
              └──────────────┬──────────────┘
                             │ enriched event
              ┌──────────────┴──────────────┐
              │  Behavioral / Fraud Layer   │
              │  Adaptive risk update       │
              └──────────────┬──────────────┘
                             │ final assessment
              ┌──────────────┴──────────────┐
              │  Explainability + Playbook  │
              │  LLM narrative generation   │
              └──────────────┬──────────────┘
                             │
                    PostgreSQL / TimescaleDB
                    → WebSocket push to frontend
```

---

## 6. UI/UX Description

### Main Dashboard

- **Threat Map:** Real-time world map (D3.js + Leaflet) showing geographic origins of detected attacks with pulsing dot animations
- **Live Feed:** Scrolling real-time list of detections with severity color coding (red/orange/yellow) and one-line summaries
- **Risk Heatmap:** Organizational risk by department/user group, updated every 30 seconds
- **KPIs:** 4 large stat callouts — Threats Today, Emails Analyzed, Avg Response Time (ms), Active Campaigns

### Analysis View

- Input box for email paste or URL submission
- Split-screen: raw input on left, analysis results on right
- Animated loading state showing which models are running (parallel progress bars)
- Score breakdown with gauge charts per model
- SHAP waterfall chart showing feature contributions
- Visual similarity heatmap overlay on screenshot

### Knowledge Graph View

- Interactive D3 force-directed graph
- Nodes: threat actors, campaigns, domains, IPs, SSL certificates, targets
- Edges: relationship type with label (e.g., "hosts", "registered_by", "shares_infrastructure")
- Click a node → side panel shows full threat actor profile
- Search/filter by entity type, date range, threat level

### SentinelChat Interface

- Clean chat UI (similar to ChatGPT)
- Source citations displayed inline with every response
- Suggested follow-up queries after each response
- Action buttons on responses (e.g., "Quarantine this campaign")
- Command palette: type `/playbook` to trigger automated responses

### Design System

- Color palette: Dark navy (`#0D1B2A`) + teal accent (`#00C9A7`) + warning red (`#FF4D6D`)
- Font: Inter (body) + Roboto Mono (code/scores)
- Component library: Tailwind CSS + shadcn/ui
- Charts: Recharts + D3.js for custom visualizations

---

## 7. Datasets & Training Strategy

| Dataset | Source | Purpose | Size |
|---|---|---|---|
| PhishTank | phishtank.org | Verified phishing URLs | ~200K+ URLs |
| Nazario Phishing Corpus | Kaggle/GitHub | Raw phishing emails for NLP | ~75K emails |
| Kaggle URL Dataset | Kaggle | URL feature engineering | ~450K URLs |
| APWG eCrime Corpus | apwg.org | Phishing email patterns | Research access |
| IEEE-CIS Fraud | Kaggle | Financial fraud patterns | 590K transactions |
| MITRE ATT&CK | attack.mitre.org | Tactic/technique mapping | Full framework |
| AlienVault OTX | otx.alienvault.com | Threat intelligence IOCs | Live feed |
| CIC-IDS / CSE-CIC | unb.ca | Bot/intrusion detection | ~2.8M flows |
| abuse.ch URLhaus | urlhaus.abuse.ch | Malicious URL intelligence | Live feed |

### Training Methodology

- **Stratified K-Fold (K=5):** Prevents overfitting on imbalanced phishing datasets
- **Adversarial Evaluation:** All models tested against LLM-rephrased phishing emails (GPT-generated paraphrases) to validate robustness against AI-enhanced attacks
- **Temporal Train-Test Split:** Train on historical data, test on most recent — simulates real-world deployment
- **SMOTE + Focal Loss:** Handles extreme class imbalance (legitimate >> phishing) via synthetic oversampling and cost-sensitive learning
- **Feedback Loop:** Analyst confirm/dismiss decisions feed back into scheduled model retraining

---

## 8. Diagram & Visual Generation Prompts

### 8.1 System Architecture Diagram

```
Prompt for DALL-E / Midjourney / Stable Diffusion:

"A clean, modern, dark-themed cybersecurity system architecture diagram for a 
platform called SentinelAI Fusion. Dark navy blue (#0D1B2A) background with 
teal (#00C9A7) accent lines and glowing node connections. Five horizontal 
layers stacked vertically, each in a distinct colored box:
Layer 1 (blue): 'Ingestion Engine' with icons for email, URL, Kafka stream
Layer 2 (teal): 'Multi-Modal AI Core' showing 4 parallel model boxes (NLP, 
URL Scorer, Visual CNN, Header Analyzer) flowing into a central Fusion Engine
Layer 3 (purple): 'Threat Intelligence' with knowledge graph network nodes
Layer 4 (orange): 'Behavioral & Fraud' with waveform biometrics visualization
Layer 5 (pink): 'Intelligence Interface' with chatbot and dashboard icons
Connecting arrows between layers with data flow labels. Corporate startup style,
minimal, blueprint aesthetic with circuit board texture overlay. 16:9 ratio."
```

### 8.2 Multi-Modal Detection Pipeline Flowchart

```
Prompt:

"Technical flowchart diagram showing a multi-modal AI phishing detection 
pipeline. Dark background, neon teal lines and nodes. Start with an 'Email / 
URL Input' node at top. It splits into 4 parallel branches:
1. NLP Intent Analyzer (with SecurityBERT model label)
2. URL Risk Scorer (XGBoost + LightGBM)  
3. Visual Brand Engine (ResNet50 CNN)
4. Header Anomaly Detector
All 4 branches converge at an 'Attention-Weighted Fusion Engine' node.
Output flows to: Threat Score, Knowledge Graph Lookup, Explanation Generator.
Style: modern tech startup, vector line art, glowing nodes, dark mode,
clean sans-serif labels, directional arrows with data type annotations."
```

### 8.3 Threat Knowledge Graph Visualization

```
Prompt:

"A dynamic cybersecurity threat knowledge graph visualization. Dark navy 
background with glowing nodes and connections. Central node labeled 'APT 
Campaign' in red. Connected nodes of different colors and sizes:
- Threat Actor nodes (red octagon)
- Phishing Domain nodes (orange circle)  
- IP Address nodes (yellow diamond)
- SSL Certificate nodes (teal square)
- Target Organization nodes (blue hexagon)
- MITRE ATT&CK Technique nodes (purple triangle)
Nodes connected by labeled edges: 'hosts', 'registered_by', 'shares_infra',
'targets', 'uses_technique'. Glowing connection lines with data pulse animation.
Network/force-directed graph style. Futuristic, dark, cyberpunk-minimal aesthetic."
```

### 8.4 User Journey / Attack Kill Chain

```
Prompt:

"A horizontal attack kill chain diagram showing the full phishing-to-fraud 
pipeline. Clean, minimal, startup-style. Light background, dark text with 
colored accent icons. Left to right flow with 6 stages connected by arrows:
Stage 1 (red): Attacker creates AI-generated phishing email
Stage 2 (orange): Victim receives & clicks malicious link  
Stage 3 (yellow): Credentials harvested via fake login page
Stage 4 (teal): Stolen credentials used in credential stuffing attack
Stage 5 (blue): Account takeover & unusual financial transactions
Stage 6 (purple): Cross-domain fraud correlation detected
Below each stage, show a small SentinelAI detection indicator showing 
'DETECTED' with the layer responsible. Corporate presentation style, 
horizontal timeline, 16:9 format."
```

### 8.5 SentinelChat RAG Architecture

```
Prompt:

"Technical diagram showing a RAG (Retrieval Augmented Generation) chatbot 
architecture for a security operations platform. Dark theme, teal and blue 
color palette. Shows:
- User chat input box on far left
- Arrow to 'Query Encoder' (embedding model)
- Arrow to 'Vector Database (ChromaDB)' cylinder with similarity search
- Parallel arrow to 'Threat Database (PostgreSQL)' 
- Both retrieved contexts flow to 'Context Assembly' block
- Context + original query flow to 'LLM (GPT-4 / Llama 3)' 
- LLM output to 'Response + Citations' displayed to user
Style: clean blueprint/technical, white connection lines on dark background,
labeled component boxes with subtle glow, data flow direction arrows."
```

---

## 9. Evaluation Metrics Coverage

| Metric | Problem Statement | How SentinelAI Fusion Addresses It |
|---|---|---|
| Detection Accuracy | PS-01 | Multi-modal fusion surpasses single-model accuracy; adversarial testing validates robustness against AI-generated attacks |
| False Positive Rate | PS-01, PS-03 | Fusion architecture with confidence thresholds and human-in-the-loop review minimizes false positives |
| Detection Speed | PS-01 | Sub-200ms parallel inference pipeline on GPU; Kafka for real-time streaming |
| Explainability | PS-01, PS-03 | SHAP values + LLM narratives for every detection; full audit trail |
| User Experience | PS-01, PS-04 | Interactive dashboard + natural language chatbot; evaluators can talk to the system directly |
| Attack Detection Accuracy | PS-02 | Behavioral biometrics module detects automated sessions with high precision |
| Real-Time Detection | PS-02 | Streaming architecture processes events as they occur, not in batch |
| Automation Capability | PS-02 | Automated playbook execution for response without human intervention |
| Scalability | PS-02, PS-05 | Kafka + microservices scales horizontally; Docker Compose for easy deployment |
| Fraud Detection Accuracy | PS-03 | Transaction anomaly correlation with phishing signals creates higher-confidence fraud detection |
| Query Understanding | PS-04 | RAG-based chatbot with semantic search understands complex analyst queries |
| Response Accuracy | PS-04 | Grounded in actual platform data via RAG; citations provided with every response |
| NLP Effectiveness | PS-05 | SecurityBERT fine-tuned on cybersecurity corpora |
| Threat Insight Quality | PS-05 | Graph-based campaign mapping provides contextual intelligence beyond isolated IOC lists |

---

## 10. Future Improvements

### Short-Term (3–6 months)

- **Browser Extension:** Real-time email/URL scanning within Gmail and Outlook — detects phishing before the user clicks
- **API Marketplace:** Security vendors integrate SentinelAI detection into their products via REST API
- **SIEM Integrations:** Pre-built connectors for Splunk, Elastic, Microsoft Sentinel with bidirectional alert sync
- **Mobile Dashboard App:** React Native version of the analyst dashboard for on-call incident response

### Medium-Term (6–12 months)

- **Federated Learning:** Organizations contribute to collective intelligence without sharing raw data — privacy-preserving threat sharing
- **Automated Takedown Orchestration:** Automated phishing site takedown workflows with domain registrars and hosting providers
- **Multi-Language Support:** Phishing detection in 20+ languages using multilingual transformer models (mBERT, XLM-R)
- **Advanced GNN Model:** Replace correlation engine with a Graph Neural Network trained end-to-end on the knowledge graph

### Long-Term (12–24 months)

- **Autonomous SOC:** Fully autonomous security operations that handles 80%+ of routine threat detection and response without human intervention
- **Predictive Threat Modeling:** Use the knowledge graph to anticipate attack campaigns before they launch based on early infrastructure registration signals
- **Digital Twin Attack Surface:** Continuous simulation of organizational attack surface to identify exposure before attackers do
- **Quantum-Resistant Cryptographic Anomaly Detection:** Prepare for post-quantum threat landscape

---

## 11. Deployment Guide

### Prerequisites

- Docker & Docker Compose
- NVIDIA GPU (optional but recommended for inference speed)
- 16GB+ RAM, 100GB+ storage
- OpenAI API key (or Ollama for local LLM)
- Neo4j Aura free tier or local Neo4j instance

### Quick Start (Development)

```bash
# Clone repository
git clone https://github.com/your-team/sentinelai-fusion
cd sentinelai-fusion

# Copy environment template
cp .env.example .env
# Edit .env: add OPENAI_API_KEY, NEO4J_URI, NEO4J_PASSWORD

# Start all services
docker-compose up -d

# Download datasets (run once)
python backend/scripts/download_datasets.py

# Train core models (or use pre-trained checkpoints)
python backend/models/nlp/train_nlp.py --epochs 3 --use-pretrained
python backend/models/url/train_url.py

# Start development server
docker-compose up frontend
# → Frontend: http://localhost:3000
# → API:      http://localhost:8000
# → API Docs: http://localhost:8000/docs
# → Neo4j:    http://localhost:7474
```

### Docker Compose Services

| Service | Port | Description |
|---|---|---|
| `backend` | 8000 | FastAPI application |
| `frontend` | 3000 | React dashboard |
| `kafka` | 9092 | Event streaming |
| `zookeeper` | 2181 | Kafka coordination |
| `postgres` | 5432 | Primary database |
| `neo4j` | 7474/7687 | Knowledge graph |
| `chromadb` | 8001 | Vector store for RAG |
| `redis` | 6379 | Caching / task queue |

### Production Deployment (Cloud)

Recommended: AWS / GCP / Azure

```bash
# Production config
docker-compose -f docker-compose.prod.yml up -d

# Scale inference workers for high throughput
docker-compose -f docker-compose.prod.yml up -d --scale ml_worker=4
```

For hackathon demo: single-machine Docker Compose is sufficient. Pre-load all threat intelligence data before the event to enable offline operation if internet is unavailable.

---

*SentinelAI Fusion — Because cyber threats don't operate in silos, and neither should your defense.*

---

**Document Version:** 1.0  
**Last Updated:** March 2026  
**Event:** HackUp 2026 — National Level Hackathon, Navi Mumbai
