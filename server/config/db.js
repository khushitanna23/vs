import mongoose from 'mongoose';

let cachedConnection = null;

/**
 * Connect to MongoDB using Mongoose with connection caching for both
 * long-running Node servers and Vercel serverless functions.
 */
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    return { connected: false, reason: 'MONGODB_URI is not set' };
  }

  if (mongoose.connection.readyState === 1) {
    return { connected: true };
  }

  if (!cachedConnection) {
    cachedConnection = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 5000,
      })
      .catch((err) => {
        cachedConnection = null;
        throw err;
      });
  }

  try {
    await cachedConnection;
    return { connected: true };
  } catch (err) {
    console.warn('MongoDB connection warning:', err.message);
    return { connected: false, reason: err.message };
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
