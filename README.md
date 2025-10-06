Border Intelligence Suite - Prototype

This repository contains a scaffold for the Border Intelligence Suite demo (hackathon). It includes:

- `apps/frontend` - React + Vite + Tailwind frontend with three dashboards (Command, Analyst, Agent) wired to realtime events.
- `apps/backend` - Node.js + Express + Socket.IO server which exposes simple APIs and realtime broadcasts.
- `services/ml-service` - Python FastAPI ML stub that mimics YOLOv8/Prophet endpoints.
- `infra/docker-compose.yml` - Development docker-compose to wire services together.

See `docs/ARCHITECTURE.md` for the architecture and integration plan.

To get started locally (requires Node.js and Python + Docker optionally):

1. Backend

```pwsh
cd apps/backend
npm install
npm run start
```

2. Frontend

```pwsh
cd apps/frontend
npm install
npm run dev
```

3. ML stub (optional)

```pwsh
cd services/ml-service
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```

This scaffold uses mocked/stubbed integrations so you can develop UI and realtime flows before wiring real ML, blockchain, or Supabase.
# Testing_Lumoraa