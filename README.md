# CyberLog Analyzer

<div align="center">

![CyberLog Analyzer Banner](https://img.shields.io/badge/CyberLog-Analyzer-3b82f6?style=for-the-badge&logo=shield&logoColor=white)

**An AI-powered Security Operations Center (SOC) dashboard for analyzing server and system logs.**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Groq](https://img.shields.io/badge/Powered_by-Groq_AI-F55036?style=flat-square)](https://groq.com)
[![CI](https://github.com/sohamindia123/CyberLog-Analyser/actions/workflows/ci.yml/badge.svg)](https://github.com/sohamindia123/CyberLog-Analyser/actions)

[**Repository**](https://github.com/sohamindia123/CyberLog-Analyser) · [**Report a Bug**](https://github.com/sohamindia123/CyberLog-Analyser/issues) · [**Request Feature**](https://github.com/sohamindia123/CyberLog-Analyser/issues)

</div>

---

## 📸 Overview

CyberLog Analyzer provides a professional, dark-themed SOC interface to:
- Parse `.log` and `.txt` server log files instantly
- Detect **brute-force attacks** and suspicious login patterns using a rule-based engine
- Generate **AI-powered threat assessments** using the Groq API (LLaMA-3.3-70b)
- Visualize event distribution, activity timelines, and top attack sources with interactive Recharts
- Export findings to CSV for reporting

---

## 🖼️ Product Screenshots

### 1. AI Security Intelligence Briefing & Threat Vectors
![AI Security Intelligence Briefing](docs/images/demo-2.png)

### 2. Interactive Charts & Paginated Event Log Table
![Interactive Charts and Log Table](docs/images/demo-3.png)

### 3. Log Upload Landing & Groq API Modal
![Landing and Groq API Modal](docs/images/demo-1.png)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **Groq AI Assessment** | Sends parsed metrics to LLaMA-3.3-70b for a contextual risk summary |
| 🛡️ **Threat Detection Engine** | Rule-based detection for brute-force and high error rates |
| 📊 **Interactive Charts** | Activity Timeline, Event Distribution Pie, Top Attack Sources |
| 🔍 **Smart Log Table** | Searchable, paginated, color-coded event log viewer |
| 📁 **File Upload** | Drag-and-drop with progress indicator |
| ⚡ **Quick Samples** | 4 built-in datasets (Normal, Mixed, Brute Force, Enterprise Large) |
| 📤 **CSV Export** | One-click export of parsed log data |
| 🔑 **Key Management** | API key stored in browser `localStorage`, never on server |

---

## 🏗️ Architecture

```
CyberLog Analyser/
├── .github/
│   └── workflows/ci.yml      # GitHub Actions CI (lint + type-check)
├── docs/
│   └── images/               # Product screenshot assets
├── backend/
│   ├── app.py                # Flask API server
│   ├── log_parser.py         # Regex-based log parsing
│   ├── threat_engine.py      # Detection rules + Groq integration
│   ├── requirements.txt      # Python dependencies
│   └── samples/              # Built-in sample .log files
├── frontend/
│   └── src/
│       ├── components/       # React components
│       ├── services/api.ts   # Axios API client
│       ├── types/index.ts    # TypeScript interfaces
│       └── App.tsx           # Main layout + routing logic
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 20+
- A free [Groq API Key](https://console.groq.com/keys) *(optional — app works in Basic Mode without one)*

### 1. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# Windows (Git Bash / PowerShell)
source venv/Scripts/activate   # Git Bash
.\venv\Scripts\Activate.ps1    # PowerShell

# macOS / Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python app.py
```

The Flask API will run on → `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

Open → `http://localhost:5173` in your browser.

### 3. Configure Groq API Key

On first launch, a modal will prompt you for a Groq API key.
- Get a **free key** at [consolegroq.com](https://console.groq.com/keys)
- The key is stored in your **browser's `localStorage`** only
- Click **"Continue without AI"** to use Basic Mode (rule-based analysis only)

---

## 🛠️ Tech Stack

**Frontend**  
React 19 • TypeScript • Vite • Tailwind CSS v3 • Recharts • Lucide Icons • Axios

**Backend**  
Python 3 • Flask • Pandas • Groq SDK • Flask-CORS

---

## 🔒 Security

- Your Groq API key is **never sent to or stored on the backend server**. It is passed as a custom HTTP header and used only to make the Groq request.
- The Flask server is intended for **local/development use only**. For production, use Gunicorn + Nginx.
- This tool is intended for **defensive security research and log analysis** only.

See [SECURITY.md](SECURITY.md) for the vulnerability reporting policy.

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

---

<div align="center">
  ⭐ <b>Repository:</b> <a href="https://github.com/sohamindia123/CyberLog-Analyser">github.com/sohamindia123/CyberLog-Analyser</a><br/>
  Made with ❤️ for the security community
</div>
