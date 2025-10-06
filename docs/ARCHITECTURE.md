Border Intelligence Suite - Architecture

See the design doc delivered in the initial plan. This file summarizes the scaffold structure and run steps for local development.

High level:
- Frontend: React + Vite + Tailwind
- Backend: Node.js + Express + Socket.IO
- ML Service: Python FastAPI stub
- Local: docker-compose for optional integration

Folders:
- `apps/frontend` - UI
- `apps/backend` - API + realtime
- `services/ml-service` - ML stubs
- `infra` - docker-compose

Security & secrets: use environment variables (.env) for keys (not checked into repo).
