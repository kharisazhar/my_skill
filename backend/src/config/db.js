const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas (or any MongoDB) using MONGODB_URI.
 * Fails fast with a clear message if the URI is missing.
 */
async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<user>')) {
    throw new Error(
      'MONGODB_URI is not set. Copy env.example to .env and paste your MongoDB Atlas connection string.'
    );
  }

  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri);
  console.log(`🗄️  MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}

module.exports = connectDB;
