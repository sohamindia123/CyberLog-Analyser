# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅        |

## Reporting a Vulnerability

If you discover a security vulnerability, please **do NOT open a public GitHub issue**.

Instead, please report it via email or GitHub's private security advisory feature.

**Please include:**
- Description of the vulnerability
- Steps to reproduce
- Potential impact

I will respond within 48 hours and work with you to understand and resolve the issue.

## Security Notes

- Your Groq API Key is stored **only in your browser's `localStorage`** and is never persisted on any server.
- The Flask backend is a development server only. For production, use a WSGI server like Gunicorn behind a reverse proxy.
- This application is intended for **defensive security research and log analysis** only.
