const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// In-memory store for demo purposes
const alerts = new Map();

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/alerts', (req, res) => {
  const id = req.body.id || `alert-${Date.now()}`;
  const alert = { ...req.body, id, status: req.body.status || 'unverified' };
  alerts.set(id, alert);
  // broadcast
  io.emit('alert:new', alert);
  res.json({ ok: true, alert });
});

app.get('/api/alerts', (req, res) => {
  res.json(Array.from(alerts.values()));
});

// Blockchain verification stub
app.post('/api/blockchain/verify', async (req, res) => {
  const { alertId } = req.body;
  if (!alertId || !alerts.has(alertId)) return res.status(400).json({ error: 'missing alertId' });
  const alert = alerts.get(alertId);
  // simulate IPFS and txHash
  const ipfs = `Qm${Math.random().toString(36).slice(2, 10)}`;
  const txHash = `0x${Math.random().toString(16).slice(2, 66)}`;
  alert.blockchain = { ipfs, txHash, verified: true };
  alerts.set(alertId, alert);
  io.emit('alert:verified', { alertId, ipfs, txHash });
  res.json({ ok: true, ipfs, txHash });
});

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('subscribe', (room) => {
    socket.join(room);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
