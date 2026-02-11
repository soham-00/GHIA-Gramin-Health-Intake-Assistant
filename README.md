<div align="center">

# 🏥 GHIA - Gramin Health Intake Assistant

### AI-Powered Multi-Agent Healthcare System for Rural India

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![LangGraph](https://img.shields.io/badge/LangGraph-Multi--Agent-7C3AED?style=for-the-badge&logo=chainlink&logoColor=white)](https://langchain-ai.github.io/langgraph/)
[![Groq](https://img.shields.io/badge/Groq-LLama_3.3-F55036?style=for-the-badge&logo=lightning&logoColor=white)](https://groq.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<p align="center">
  <img src="https://img.shields.io/badge/🇮🇳_Made_for-Rural_India-FF9933?style=for-the-badge" alt="Made for Rural India"/>
  <img src="https://img.shields.io/badge/🗣️_Languages-13+_Indian_Languages-138808?style=for-the-badge" alt="Languages"/>
</p>

---

**Bridging the healthcare gap in rural India through voice-powered AI**

[🚀 Quick Start](#-quick-start) •
[✨ Features](#-key-features) •
[🏗️ Architecture](#️-system-architecture) •
[📖 API Docs](#-api-endpoints) •
[🤝 Contributing](#-contributing)

</div>

---

## 🎯 The Problem We're Solving

<table>
<tr>
<td width="50%">

### 💔 Healthcare Challenges in Rural India

- **1 doctor per 10,000+ patients** in rural areas
- **Language barrier**: Patients speak regional languages, medical records need English
- **Limited time**: Doctors spend 2-3 minutes per patient
- **No digital records**: Paper-based systems lead to information loss
- **Delayed triage**: Critical cases often wait too long

</td>
<td width="50%">

### 💚 How GHIA Helps

- ✅ **Voice-first**: Patients speak naturally in 13+ Indian languages
- ✅ **AI Triage**: Automatic urgency classification with red flag detection
- ✅ **Bilingual Output**: Local language summaries for patients, English for doctors
- ✅ **Red Flag Detection**: Never miss critical symptoms
- ✅ **Outbreak Alerts**: Community health surveillance

</td>
</tr>
</table>

---

## ✨ Key Features

<table>
<tr>
<td align="center" width="25%">
<h3>🎙️</h3>
<h4>Voice-First Interface</h4>
<p>Patients speak naturally in Hindi, Bengali, Tamil, Telugu, and 13+ Indian languages</p>
</td>
<td align="center" width="25%">
<h3>🤖</h3>
<h4>Multi-Agent AI</h4>
<p>7 specialized agents working together autonomously via LangGraph</p>
</td>
<td align="center" width="25%">
<h3>🚨</h3>
<h4>Smart Triage</h4>
<p>Hybrid rule-based + LLM urgency classification with red flag detection</p>
</td>
<td align="center" width="25%">
<h3>🌐</h3>
<h4>Bilingual Reports</h4>
<p>Local language summary for patients, English for medical records</p>
</td>
</tr>
<tr>
<td align="center" width="25%">
<h3>🩺</h3>
<h4>Doctor Dashboard</h4>
<p>React-based case management with search, filters, and analytics</p>
</td>
<td align="center" width="25%">
<h3>🔒</h3>
<h4>Privacy-First</h4>
<p>AES-256 encryption, audit logging, DPDP Act compliance</p>
</td>
<td align="center" width="25%">
<h3>🦠</h3>
<h4>Outbreak Detection</h4>
<p>Temporal-spatial analysis for disease cluster alerts</p>
</td>
<td align="center" width="25%">
<h3>⚡</h3>
<h4>Multi-LLM Fallback</h4>
<p>Groq + Gemini provider support with automatic fallback</p>
</td>
</tr>
</table>

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     GHIA - Multi-Agent Architecture                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│   📱 Frontend (React 19 + Vite + TypeScript + TailwindCSS)             │
│   ┌─────────────────┐  ┌──────────────────┐  ┌──────────────────┐     │
│   │  Landing Page    │  │  Patient Intake   │  │ Doctor Dashboard │     │
│   │  (Role Select)   │  │  (Voice/Text/i18n)│  │  (Case Mgmt)     │     │
│   └─────────────────┘  └──────────────────┘  └──────────────────┘     │
│           │                     │                      │                │
│   ─────────────────────────────────────────────────────────────────    │
│                                 ▼                                       │
│   🔌 FastAPI Backend (server/)                                         │
│   ┌───────────────────────────────────────────────────────────────┐    │
│   │   /api/intake/audio    (Audio upload + ASR)                   │    │
│   │   /api/intake/text     (Text intake)                          │    │
│   │   /api/intake/process  (Full pipeline)                        │    │
│   │   /api/dashboard/*     (Case management API)                  │    │
│   │   /api/media/*         (Audio playback)                       │    │
│   │   /api/abdm/*          (ABDM mock integration)                │    │
│   └───────────────────────────┬───────────────────────────────────┘    │
│                               ▼                                         │
│   🎤 Audio Processing                                                  │
│   ┌───────────────────────────────────────────────────────────────┐    │
│   │   1. CPU Enhancement (Denoise/Amplify via noisereduce)        │    │
│   │   2. ASR: Faster-Whisper (Medium, Int8, VAD)                  │    │
│   │   Hindi • Bengali • Tamil • Telugu • 13+ Indic Languages      │    │
│   └───────────────────────────┬───────────────────────────────────┘    │
│                               ▼                                         │
│   🧠 ORCHESTRATOR (LangGraph — 7 Agents)                              │
│   ┌────────────────────────────────────────────────────────────────┐   │
│   │                                                                 │   │
│   │  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐       │   │
│   │  │   MEDICAL    │   │   QUALITY    │   │ INTERROGATOR │       │   │
│   │  │  EXTRACTOR   │──►│   CHECKER    │──►│    AGENT     │       │   │
│   │  │    AGENT     │   │    AGENT     │   │              │       │   │
│   │  └──────────────┘   └──────────────┘   └──────┬───────┘       │   │
│   │         │                                      │               │   │
│   │         ▼                                      ▼               │   │
│   │  ┌──────────────┐   ┌──────────────────────────────┐          │   │
│   │  │  TRIAGE      │   │   CLINICAL DECISION SUPPORT  │          │   │
│   │  │  AGENT       │──►│   (ICD-11 + Drug Normalize)  │          │   │
│   │  └──────────────┘   └──────────────┬───────────────┘          │   │
│   │                                    │                           │   │
│   │                    ┌───────────────┴──────────────┐            │   │
│   │                    ▼                              ▼            │   │
│   │         ┌──────────────────┐   ┌──────────────────────┐       │   │
│   │         │ OUTBREAK AWARE   │   │    OUTPUT AGENT      │       │   │
│   │         │    AGENT         │──►│  (Bilingual Summary) │       │   │
│   │         └──────────────────┘   └──────────────────────┘       │   │
│   │                                                                │   │
│   └────────────────────────────────────────────────────────────────┘   │
│                                        │                                │
│   ─────────────────────────────────────────────────────────────────    │
│                                        ▼                                │
│   💾 Data Layer                                                        │
│   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐              │
│   │   SQLite     │   │  AES-256     │   │    Audit     │              │
│   │   Database   │   │  Encryption  │   │    Logs      │              │
│   └──────────────┘   └──────────────┘   └──────────────┘              │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🤖 Multi-Agent System

GHIA uses **LangGraph** for orchestrating **7 specialized AI agents**:

| Agent | Icon | Role | Capabilities |
|-------|:----:|------|--------------|
| **Medical Extractor** | 🔍 | Extract symptoms & medical info | Hinglish understanding, MedCAT NER, duration parsing, severity assessment |
| **Quality Checker** | ✅ | Validate extracted data | Completeness check, confidence scoring, self-reflection |
| **Interrogator** | 💬 | Generate follow-up questions | Identifies missing information, generates Hindi questions |
| **Triage** | 🚨 | Urgency classification | Hybrid rule-based + LLM triage, red flag detection |
| **Clinical Decision Support** | 🏥 | Medical analysis | ICD-11 coding, drug normalization, treatment suggestions |
| **Outbreak Awareness** | 🦠 | Community health monitoring | Temporal-spatial analysis, cluster detection, alerts |
| **Output Generator** | 📝 | Create bilingual summaries | Local language + English reports, doctor-ready documentation |

### Agent Decision Flow

```mermaid
graph LR
    A[Patient Input] --> B[Medical Extractor]
    B --> C[Quality Checker]
    C -->|Low Quality| D[Interrogator]
    D --> B
    C -->|High Quality| E[Triage Agent]
    E --> F[Clinical Decision]
    F --> G[Outbreak Awareness]
    G --> H[Output Generator]
    H --> I[Doctor Dashboard]
```

---

## 🚀 Quick Start

### Prerequisites

- **Python 3.10+** (for the backend)
- **Node.js 18+** (for the React frontend)
- [Groq API Key](https://console.groq.com/) or [Gemini API Key](https://aistudio.google.com/) (at least one required)
- FFmpeg (for audio processing)

### 1️⃣ Clone & Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/GHIA-Gramin-Health-Intake-Assistant.git
cd GHIA-Gramin-Health-Intake-Assistant
```

### 2️⃣ Backend Setup

```bash
cd server

# Create virtual environment
python -m venv .venv

# Activate (Windows)
.\.venv\Scripts\activate

# Activate (Linux/Mac)
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Build for production (served by FastAPI)
npm run build
```

### 4️⃣ Configure Environment

Create a `.env` file inside the `server/` directory:

```env
# LLM Configuration (at least one required)
GROQ_API_KEY=your_groq_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

# Application Settings
APP_NAME=GHIA
ENVIRONMENT=development

# Optional: LiveKit for real-time audio
LIVEKIT_API_KEY=your_key
LIVEKIT_API_SECRET=your_secret
LIVEKIT_URL=wss://your-instance.livekit.cloud
```

### 5️⃣ Run the Application

```bash
# Terminal 1: Start Backend (from project root)
cd server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Terminal 2: Start Frontend Dev Server (for development)
cd frontend
npm run dev
```

> **Note:** In production, run `npm run build` in the `frontend/` directory. The FastAPI server automatically serves the built frontend from `frontend/dist/`.

### 6️⃣ Access the Application

| Interface | URL | Description |
|-----------|-----|-------------|
| 🏠 Landing Page | http://localhost:5173 | Role selection (Patient / Doctor) |
| 📱 Patient Intake | http://localhost:5173/patient | Voice/text intake with language selection |
| 🩺 Doctor Dashboard | http://localhost:5173/doctor | Case management & analytics |
| 🔌 API Docs | http://localhost:8000/docs | Interactive Swagger documentation |
| ❤️ Health Check | http://localhost:8000/health | System status |

---

## 📖 API Endpoints

### Intake Endpoints

| Method | Endpoint | Description |
|:------:|----------|-------------|
| `POST` | `/api/intake/audio` | Upload audio for transcription & analysis |
| `POST` | `/api/intake/text` | Submit text for analysis |
| `POST` | `/api/intake/process` | Full clinical decision support pipeline |
| `POST` | `/api/intake/demo` | Run demo with sample Hindi input |
| `GET`  | `/api/intake/languages` | List supported languages |

### Dashboard Endpoints

| Method | Endpoint | Description |
|:------:|----------|-------------|
| `GET` | `/api/dashboard/intakes` | List all intake records |
| `GET` | `/api/dashboard/stats` | Summary statistics |
| `GET` | `/api/dashboard/alerts` | Active alerts & urgent cases |
| `GET` | `/api/dashboard/intakes/{id}` | Get specific intake details |

### Media & Other Endpoints

| Method | Endpoint | Description |
|:------:|----------|-------------|
| `POST` | `/api/feedback/` | Submit doctor feedback |
| `GET`  | `/api/feedback/performance` | AI accuracy metrics |
| `GET`  | `/api/media/audio/{filename}` | Stream audio recordings |
| `*`    | `/api/abdm/*` | ABDM mock integration endpoints |

### Example: Submit Text Intake

```bash
curl -X POST "http://localhost:8000/api/intake/text" \
  -H "Content-Type: multipart/form-data" \
  -F "text=मुझे कमर में बहुत दर्द है तीन दिन से। बुखार भी है।" \
  -F "language=hi"
```

**Response:**

```json
{
  "id": 1,
  "session_id": "abc123",
  "risk_level": "moderate",
  "summary_english": "Patient presents with severe back pain for 3 days with fever.",
  "summary_hindi": "मरीज़ को 3 दिनों से कमर में तेज़ दर्द और बुखार है।",
  "symptoms": [
    {"symptom": "back pain", "severity": "severe", "duration": "3 days"},
    {"symptom": "fever", "severity": "moderate"}
  ],
  "recommended_action": "Examination within 24-48 hours.",
  "follow_up_questions": ["क्या दर्द टांगों तक जा रहा है?", "पेशाब में कोई तकलीफ़?"]
}
```

---

## 📁 Project Structure

```
GHIA/
├── 📂 server/                        # Backend (FastAPI + Python)
│   ├── 📄 requirements.txt           # Python dependencies
│   ├── 📄 .env                       # Environment variables
│   └── 📂 app/
│       ├── 📄 main.py                # FastAPI entry point + SPA serving
│       ├── 📄 config.py              # Settings, feature flags, multi-provider config
│       ├── 📂 agents/
│       │   ├── 📄 orchestrator.py    # LangGraph 7-agent pipeline
│       │   ├── 📄 clinical_decision.py # ICD-11 coding & treatment support
│       │   └── 📄 base_agent.py      # Agent base classes
│       ├── 📂 services/
│       │   ├── 📄 asr.py             # Faster-Whisper ASR (13+ languages)
│       │   ├── 📄 llm.py             # Multi-provider LLM (Groq + Gemini + fallback)
│       │   ├── 📄 medical_ner.py     # Medical NER extraction
│       │   ├── 📄 medical_kb.py      # Medical knowledge base & red flags
│       │   ├── 📄 drug_normalizer.py # Drug name normalization
│       │   ├── 📄 translator.py      # IndicTrans2 translation service
│       │   ├── 📄 outbreak_detection.py # Outbreak surveillance
│       │   ├── 📄 audio_enhancement.py  # CPU-based noise reduction
│       │   ├── 📄 security.py        # AES-256 encryption & audit logging
│       │   ├── 📄 analytics.py       # Analytics service
│       │   ├── 📄 tts.py             # Text-to-speech (gTTS)
│       │   └── 📄 ...                # Additional services
│       ├── 📂 routes/
│       │   ├── 📄 intake.py          # Intake API routes
│       │   ├── 📄 dashboard.py       # Dashboard API routes
│       │   ├── 📄 feedback.py        # Feedback API routes
│       │   ├── 📄 media.py           # Audio media routes
│       │   └── 📄 abdm_proxy.py      # ABDM mock routes
│       ├── 📂 db/
│       │   ├── 📄 database.py        # SQLite + SQLAlchemy
│       │   └── 📄 repository.py      # Data access layer
│       └── 📂 schemas/
│           ├── 📄 intake.py          # Intake Pydantic models
│           └── 📄 patient.py         # Patient Pydantic models
├── 📂 frontend/                      # Frontend (React 19 + Vite + TypeScript)
│   ├── 📄 package.json               # Node.js dependencies
│   ├── 📄 vite.config.ts             # Vite configuration
│   ├── 📄 tsconfig.json              # TypeScript configuration
│   └── 📂 src/
│       ├── 📄 App.tsx                # Root app with routing
│       ├── 📄 main.tsx               # React entry point
│       ├── 📂 pages/
│       │   ├── 📄 Landing.tsx        # Role selection (Patient/Doctor)
│       │   ├── 📄 PatientIntake.tsx  # Voice/text intake with i18n
│       │   └── 📄 DoctorDashboard.tsx # Case management dashboard
│       ├── 📂 components/
│       │   ├── 📄 AudioRecorder.tsx  # Voice recording component
│       │   └── 📄 Layout.tsx         # App layout with language selector
│       └── 📂 i18n/
│           └── 📄 translations.ts   # Multi-language UI translations
├── 📂 dashboard/
│   └── 📄 app.py                     # Streamlit dashboard (legacy)
├── 📂 tests/                         # Test suite
├── 📄 README.md
├── 📄 pytest.ini
└── 📄 .gitignore
```

---

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="16%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="48" height="48" alt="Python" />
<br>Python 3.10+
</td>
<td align="center" width="16%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" width="48" height="48" alt="FastAPI" />
<br>FastAPI
</td>
<td align="center" width="16%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="48" height="48" alt="React" />
<br>React 19
</td>
<td align="center" width="16%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="48" height="48" alt="TypeScript" />
<br>TypeScript
</td>
<td align="center" width="16%">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg" width="48" height="48" alt="SQLite" />
<br>SQLite
</td>
<td align="center" width="16%">
<img src="https://vitejs.dev/logo.svg" width="48" height="48" alt="Vite" />
<br>Vite 7
</td>
</tr>
</table>

| Category | Technology |
|----------|------------|
| **Backend** | FastAPI + Uvicorn |
| **Frontend** | React 19 + TypeScript + TailwindCSS v4 + Vite |
| **Multi-Agent** | LangGraph + LangChain |
| **LLM** | Groq (Llama 3.3 70B) + Gemini (1.5 Flash) — Multi-provider with fallback |
| **ASR** | Faster-Whisper (Medium, Int8/CPU, VAD-enabled) |
| **Medical NLP** | MedCAT NER + Drug Normalization |
| **Translation** | IndicTrans2 + IndicTransToolkit |
| **Database** | SQLite + SQLAlchemy + AES-256 encryption |
| **Routing** | React Router v7 |
| **UI Icons** | Lucide React |
| **Audio Pipeline** | Lite-Audio (Store-and-Forward + CPU Denoise via noisereduce) |

---

## 🌐 Supported Languages

GHIA supports **13+ Indian languages** (Pan-India Support):

| Language | Code | Status |
|----------|:----:|:------:|
| Hindi | `hi` | ✅ Full Support |
| English | `en` | ✅ Full Support |
| Bengali | `bn` | ✅ Supported |
| Gujarati | `gu` | ✅ Supported |
| Marathi | `mr` | ✅ Supported |
| Tamil | `ta` | ✅ Supported |
| Telugu | `te` | ✅ Supported |
| Kannada | `kn` | ✅ Supported |
| Malayalam | `ml` | ✅ Supported |
| Punjabi | `pa` | ✅ Supported |
| Odia | `or` | ✅ Supported |
| Urdu | `ur` | ✅ Supported |
| Nepali | `ne` | ✅ Supported |

---

## 📊 Demo

### Quick Demo

```bash
# Run demo with sample Hindi input
curl -X POST "http://localhost:8000/api/intake/demo"
```

### Sample Inputs to Try

```bash
# Back pain with fever (Hindi)
curl -X POST "http://localhost:8000/api/intake/text" \
  -F "text=मुझे कमर में बहुत दर्द है तीन दिन से। बुखार भी है।" \
  -F "language=hi"

# Chest pain — Urgent (Hindi)
curl -X POST "http://localhost:8000/api/intake/text" \
  -F "text=सीने में दर्द हो रहा है और सांस लेने में तकलीफ है।" \
  -F "language=hi"

# Headache with vomiting (Hinglish)
curl -X POST "http://localhost:8000/api/intake/text" \
  -F "text=sir mein bahut dard hai aur ulti bhi ho rahi hai" \
  -F "language=hi"
```

---

## 🔒 Security & Privacy

| Feature | Implementation |
|---------|----------------|
| 🔐 Data Encryption | AES-256 encryption for all sensitive patient data |
| 📝 Audit Logging | All access logged with timestamps and user tracking |
| 🔑 JWT Authentication | Secure token-based session management |
| 🏠 Local Storage | All data stored locally (no cloud dependency) |
| 📜 DPDP Compliance | Data retention policies aligned with India's Digital Personal Data Protection Act |
| 🛡️ Rate Limiting | Configurable per-IP and per-user rate limits |

---

## 🦠 Outbreak Detection

GHIA includes a community health surveillance system:

- **Temporal Analysis**: Detects unusual symptom spikes over configurable time windows
- **Spatial Clustering**: Identifies geographic disease clusters by PHC region
- **Alert System**: Notifies health authorities of potential outbreaks
- **Agent Integration**: Outbreak context enriches clinical decisions and recommendations

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFeature`)
5. 🔃 Open a Pull Request

### Development Setup

```bash
# Backend
cd server
pip install -r requirements.txt
pytest  # Run tests

# Frontend
cd frontend
npm install
npm run dev   # Dev server with HMR
npm run lint  # ESLint
npm run build # Production build
```

---

## 📈 Roadmap

- [x] Multi-agent orchestration with LangGraph (7 agents)
- [x] 13+ Indian language ASR support
- [x] Bilingual summaries (local language + English)
- [x] React-based Doctor Dashboard
- [x] React-based Patient Intake with voice recording
- [x] Outbreak detection & awareness
- [x] Multi-LLM provider support (Groq + Gemini)
- [x] ICD-11 coding & drug normalization
- [ ] ABDM (Ayushman Bharat) production integration
- [ ] WhatsApp bot interface
- [ ] Progressive Web App (offline mode)
- [ ] Mobile app (React Native)
- [ ] Voice response (TTS) for patients

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

<div align="center">

Built with ❤️ for **Rural India**

*Empowering rural healthcare through AI*

---

<p>
<a href="https://github.com/yourusername/GHIA-Gramin-Health-Intake-Assistant">⭐ Star this repo</a> •
<a href="https://github.com/yourusername/GHIA-Gramin-Health-Intake-Assistant/issues">🐛 Report Bug</a> •
<a href="https://github.com/yourusername/GHIA-Gramin-Health-Intake-Assistant/issues">💡 Request Feature</a>
</p>

</div>
