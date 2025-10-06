Backend (Node.js + Express + Socket.IO)

Run locally:

```pwsh
cd apps/backend
npm install
npm run dev
```

Endpoints:
- `GET /health`
- `POST /api/alerts` - create alert (broadcasts `alert:new`)
- `GET /api/alerts` - list alerts
- `POST /api/blockchain/verify` - stubbed verification

Socket.IO events:
- server emits `alert:new` and `alert:verified`.
