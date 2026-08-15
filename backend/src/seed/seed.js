/**
 * Seed script.
 *   node src/seed/seed.js            -> wipe + insert contents and a demo user
 *   node src/seed/seed.js --destroy  -> wipe contents and demo user only
 *
 * Reads MONGODB_URI from .env (same as the server).
 */
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Content = require('../models/Content');
const User = require('../models/User');
const contents = require('../data/contents');

const DEMO = { name: 'Budi Santoso', email: 'demo@myskill.id', password: 'password123' };

async function importData() {
  await Content.deleteMany({});
  await Content.insertMany(contents);
  console.log(`✅ Inserted ${contents.length} contents`);

  await User.deleteMany({ email: DEMO.email });
  const user = new User({ name: DEMO.name, email: DEMO.email });
  await user.setPassword(DEMO.password);
  await user.save();
  console.log(`✅ Demo user ready -> ${DEMO.email} / ${DEMO.password}`);
}

async function destroyData() {
  await Content.deleteMany({});
  await User.deleteMany({ email: DEMO.email });
  console.log('🗑️  Contents and demo user removed');
}

(async () => {
  try {
    await connectDB();
    if (process.argv.includes('--destroy')) {
      await destroyData();
    } else {
      await importData();
    }
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
})();
