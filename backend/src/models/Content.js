const mongoose = require('mongoose');

const CATEGORIES = ['Otomotif', 'Rumah', 'Kerajinan'];
const TYPES = ['article', 'video'];

const contentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, enum: CATEGORIES, index: true },
    type: { type: String, required: true, enum: TYPES, index: true },
    author: { type: String, required: true, trim: true },

    // Short summary shown on cards / lists.
    excerpt: { type: String, required: true, trim: true },

    // article -> body holds the reading content (markdown-ish plain text).
    body: { type: String, default: '' },

    // video -> youtubeId is the 11-char YouTube video id used for the embed.
    youtubeId: { type: String, default: '' },

    // UI helpers.
    thumbnailGradient: { type: String, default: 'orange' }, // orange | purple | teal | blue | green
    readMinutes: { type: Number, default: 5 }, // articles
    durationLabel: { type: String, default: '' }, // videos, e.g. "12:30"
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

// Text index powers the ?q= search across title / excerpt / author.
contentSchema.index({ title: 'text', excerpt: 'text', author: 'text' });

contentSchema.statics.CATEGORIES = CATEGORIES;
contentSchema.statics.TYPES = TYPES;

module.exports = mongoose.model('Content', contentSchema);
