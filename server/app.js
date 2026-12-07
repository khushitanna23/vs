import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { connectDatabase, isDatabaseConnected } from './config/db.js';
import enquiryRoutes from './routes/enquiryRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  const allowedOrigin = process.env.CLIENT_ORIGIN || '*';
  app.use(
    cors({
      origin: allowedOrigin === '*' ? true : allowedOrigin.split(',').map((s) => s.trim()),
    })
  );
  app.use(express.json({ limit: '1mb' }));

  // Health endpoint
  app.get('/api/health', async (_req, res) => {
    await connectDatabase();
    res.json({
      status: 'ok',
      service: 'VEDANCO SCHOOL OF STUDIES API',
      database: isDatabaseConnected() ? 'connected' : 'not_configured',
      timestamp: new Date().toISOString(),
    });
  });

  // API routes
  app.use('/api', enquiryRoutes);

  // Serve built React frontend in standalone production mode (non-Vercel)
  const clientDistPath = path.resolve(__dirname, '../client/dist');
  if (!process.env.VERCEL && fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      return res.sendFile(path.join(clientDistPath, 'index.html'));
    });
  }

  return app;
}
