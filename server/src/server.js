import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { connectDB } from './config/db.js';

const port = process.env.PORT || 5000;

async function start() {
  await connectDB().catch((error) => {
    console.warn('MongoDB connection skipped:', error.message);
    return null;
  });

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

start();
