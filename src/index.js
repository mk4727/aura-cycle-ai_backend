// import dns from 'node:dns';
// dns.setServers(['8.8.8.8', '8.8.4.4']);

import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import meRoutes from './routes/me.js';
import periodRoutes from './routes/periods.js';
import symptomRoutes from './routes/symptoms.js';
import lifestyleRoutes from './routes/lifestyle.js';
import pcosRoutes from './routes/pcos.js';
import chatRoutes from './routes/chat.js';

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }));
app.get('/', (_req, res) => res.json({
  name: 'BloomCycle API',
  routes: {
    'POST /api/auth/signup': '{ name, email, password, mobile?, age }',
    'POST /api/auth/login': '{ email, password }',
    'GET|PATCH /api/me': 'Bearer token',
    'GET|POST /api/periods': 'Bearer token',
    'GET|POST /api/symptoms': 'Bearer token',
    'GET|PUT /api/lifestyle': 'Bearer token',
    'GET|PUT /api/pcos': 'Bearer token',
    'GET|POST /api/chat': 'Bearer token',
  },
}));
app.use('/api/auth', authRoutes);
app.use('/api/me', meRoutes);
app.use('/api/periods', periodRoutes);
app.use('/api/symptoms', symptomRoutes);
app.use('/api/lifestyle', lifestyleRoutes);
app.use('/api/pcos', pcosRoutes);
app.use('/api/chat', chatRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

const port = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI;

async function start() {
  if (!uri) {
    console.warn('⚠️  MONGODB_URI is empty — starting server without DB. Fill .env to enable persistence.');
  } else {
    await mongoose.connect(uri);
    console.log('✅ Connected to MongoDB Atlas');
  }
  app.listen(port, () => console.log(`🚀 Backend listening on http://localhost:${port}`));
}
start().catch((e) => { console.error(e); process.exit(1); });
