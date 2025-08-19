# LLM Multi-Provider Dashboard

A full-stack application to query multiple LLM providers (OpenAI, Anthropic, Google Gemini, and easily extensible to more) simultaneously and view consolidated results side by side.

Features
- Side-by-side results for multiple providers
- Enable/disable providers with collapsible icons for disabled ones
- Per-provider model selection
- Prompt input with history and templates
- Loading and error states per provider
- Export sessions (JSON, CSV; PDF via browser print-to-PDF)
- API key settings stored locally (never persisted on server)
- Backend aggregation with parallel provider calls
- Modular provider adapters, extensible to add new providers
- Optional in-memory caching
- Logging and basic rate limiting
- Dockerized for deployment

Monorepo Structure
- server/ — FastAPI + Python backend
- client/ — Vite + React + TypeScript frontend
- docs/ — Usage and deployment guides

Quick Start
1) Prerequisites
- Python 3.7+
- Node.js 18+
- pnpm or npm or yarn

2) Configure environment
- Copy server/.env.example to server/.env and fill keys if you want server-managed keys. If omitted, you can provide keys in the client UI and they will be sent per-request.

3) Install dependencies
- server: create a virtual environment using `python3 -m venv venv`, activate it with `source venv/bin/activate`, then run `pip install -r requirements.txt`
- client: cd client && pnpm install

4) Run development
- In one terminal:
cd server
uvicorn server.app:app --reload
- In another terminal:
cd client
pnpm dev
- Open http://localhost:5173 (Vite). Backend runs at http://localhost:8000

5) Docker (optional)
- docker-compose up --build

Security Notes
- Client allows storing API keys in browser localStorage and sends them in headers per request to the backend; the backend uses them only to forward requests and never persists them.
- Alternatively, set provider keys in server/.env to avoid sending keys from the browser.
- Use HTTPS in production.

Docs
- docs/USAGE.md — user guide
- docs/DEPLOYMENT.md — deployment guide

Testing
- server: pytest or unittest (after writing tests)
License
- MIT

