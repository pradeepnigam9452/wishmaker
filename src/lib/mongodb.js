import mongoose from 'mongoose';
import dns from 'node:dns';

// Force DNS servers to Cloudflare (1.1.1.1) & Google (8.8.8.8) to resolve MongoDB Atlas SRV records
try {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
} catch (err) {
  console.warn('Failed to set initial custom DNS servers:', err.message);
}

const MONGODB_URI = process.env.MONGODB_URI;

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    console.warn('MONGODB_URI is not set in environment variables.');
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    try {
      dns.setServers(["1.1.1.1", "8.8.8.8"]);
    } catch (err) {
      // Ignore if already set or locked by environment
    }

    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      console.log('Successfully connected to MongoDB');
      return mongooseInstance;
    }).catch((err) => {
      console.error('Error connecting to MongoDB:', err.message);
      cached.promise = null;
      return null;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    return null;
  }

  return cached.conn;
}
