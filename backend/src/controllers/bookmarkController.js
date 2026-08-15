const Content = require('../models/Content');

// GET /api/bookmarks  (protected) — the current user's saved content.
async function getBookmarks(req, res, next) {
  try {
    await req.user.populate('bookmarks');
    return res.json({ count: req.user.bookmarks.length, items: req.user.bookmarks });
  } catch (err) {
    next(err);
  }
}

// POST /api/bookmarks/:contentId/toggle  (protected)
// Adds the content to bookmarks if absent, removes it if present.
async function toggleBookmark(req, res, next) {
  try {
    const { contentId } = req.params;

    const content = await Content.findById(contentId);
    if (!content) {
      return res.status(404).json({ message: 'Konten tidak ditemukan' });
    }

    const idx = req.user.bookmarks.findIndex((b) => b.toString() === contentId);
    let bookmarked;
    if (idx >= 0) {
      req.user.bookmarks.splice(idx, 1);
      bookmarked = false;
    } else {
      req.user.bookmarks.push(content._id);
      bookmarked = true;
    }
    await req.user.save();

    return res.json({
      bookmarked,
      bookmarks: req.user.bookmarks,
      message: bookmarked ? 'Ditambahkan ke bookmark' : 'Dihapus dari bookmark',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getBookmarks, toggleBookmark };
