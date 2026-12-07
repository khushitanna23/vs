import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  const dbStatus = await connectDatabase();
  const app = createApp();

  app.listen(PORT, () => {
    console.log(`VEDANCO MERN API listening on http://localhost:${PORT}`);
    if (dbStatus.connected) {
      console.log('MongoDB connected successfully.');
    } else {
      console.log(`MongoDB not connected (${dbStatus.reason}). Running in fallback mode.`);
    }
  });
}

startServer();
