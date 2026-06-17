# CyberLog Analyzer

A professional, full-stack cybersecurity dashboard for analyzing server and system logs. The application provides a modern Security Operations Center (SOC) style interface to visualize log activity, detect suspicious behavior, and generate actionable security insights. 

**Powered by the Groq API**, this tool utilizes LLaMA-3 to generate human-readable, intelligent threat assessments dynamically based on your parsed log metrics.

## Features

- **AI-Powered Threat Assessment**: Integrates with Groq API to provide deep, contextual explanations of detected risks and immediate remediation recommendations.
- **Automated Threat Detection Engine**: Identifies brute-force attacks and suspicious error patterns based on customizable rules.
- **Interactive SOC Dashboard**: A sleek, dark-themed, responsive interface built with React, Tailwind CSS, and shadcn/ui.
- **Log Parsing & Analytics**: Uses Python Pandas to parse standard log formats and extract actionable intelligence.
- **Rich Visualizations**: Recharts integration for Activity Timelines, Event Distribution, and Top Attack Sources.
- **Comprehensive Log Viewer**: Searchable, sortable, and paginated log table with CSV export functionality.
- **Built-in Examples**: Pre-loaded normal, mixed, and brute-force attack logs for immediate testing.

## Tech Stack

**Frontend**:
- React 19 (Vite)
- TypeScript
- Tailwind CSS v3
- Recharts (Data Visualization)
- Lucide React (Icons)
- Axios

**Backend**:
- Python 3
- Flask & Flask-CORS
- Pandas (Data Processing)
- Groq SDK

## Project Architecture

```text
CyberLog Analyser/
├── backend/
│   ├── app.py                 # Main Flask server and API endpoints
│   ├── log_parser.py          # Regex-based log parsing logic
│   ├── threat_engine.py       # Rule-based detection & Groq API integration
│   ├── requirements.txt       # Python dependencies
│   └── samples/               # Built-in sample logs for testing
├── frontend/
│   ├── src/
│   │   ├── components/        # UI components (ApiKeyModal, Charts, LogTable)
│   │   ├── services/          # Axios API integration
│   │   ├── types/             # TypeScript interfaces
│   │   ├── App.tsx            # Main application layout
│   │   └── index.css          # Tailwind and global styles
│   ├── tailwind.config.js     # Tailwind theme configuration
│   └── vite.config.ts         # Vite configuration
└── README.md                  # Project documentation
```

## Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows (Git Bash):
   source venv/Scripts/activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the Flask server:
   ```bash
   python app.py
   ```
   The backend will run on `http://localhost:5000`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the local URL (typically `http://localhost:5173`) in your browser.

## Usage & API Key

1. Upon first opening the application, you will be prompted to enter a **Groq API Key**. You can get a free API key from [console.groq.com](https://console.groq.com).
2. The key is stored securely in your browser's local storage and is never saved on the backend server.
3. Click "Normal Activity" or "Brute Force Attack" to load built-in sample data.
4. The system will parse the log, run its internal detection engine, and then query the Groq API to generate a final Security Assessment.
5. Review the **Security Assessment** panel for the risk classification.
6. Use the "Export to CSV" button on the Event Logs table to save the parsed tabular data.

## Log Format Support

The default parser expects a generic format:
`[Timestamp] [Severity] [Module] Message`
e.g., `[2026-06-17 02:15:01] [WARNING] [Auth] Failed login attempt for user root from 203.0.113.45`

The system attempts to parse additional information (like IP addresses and usernames) directly from standard standard login messages.

## License
MIT License
