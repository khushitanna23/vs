import 'dotenv/config';
import { createApp } from '../server/app.js';
import { connectDatabase } from '../server/config/db.js';

const app = createApp();

export default async function handler(req, res) {
  await connectDatabase();
  return app(req, res);
}
