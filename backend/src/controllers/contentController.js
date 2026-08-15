const Content = require('../models/Content');

// GET /api/contents?q=&category=&type=   (protected)
// Lists content with optional search + filters.
async function getContents(req, res, next) {
  try {
    const { q, category, type } = req.query;
    const filter = {};

    if (category && category !== 'Semua') filter.category = category;
    if (type) filter.type = type;

    // Case-insensitive search across title / excerpt / author.
    if (q && q.trim()) {
      const rx = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: rx }, { excerpt: rx }, { author: rx }, { tags: rx }];
    }

    const items = await Content.find(filter).sort({ createdAt: -1 });
    return res.json({ count: items.length, items });
  } catch (err) {
    next(err);
  }
}

// GET /api/contents/categories  (protected) — for the filter chips.
async function getCategories(req, res) {
  return res.json({ categories: ['Semua', ...Content.CATEGORIES] });
}

// GET /api/contents/:idOrSlug  (protected)
async function getContentById(req, res, next) {
  try {
    const { idOrSlug } = req.params;
    const byId = idOrSlug.match(/^[0-9a-fA-F]{24}$/);
    const item = byId
      ? await Content.findById(idOrSlug)
      : await Content.findOne({ slug: idOrSlug.toLowerCase() });

    if (!item) {
      return res.status(404).json({ message: 'Konten tidak ditemukan' });
    }
    return res.json({ item });
  } catch (err) {
    next(err);
  }
}

module.exports = { getContents, getCategories, getContentById };
