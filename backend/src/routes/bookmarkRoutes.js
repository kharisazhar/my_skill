const express = require('express');
const { getBookmarks, toggleBookmark } = require('../controllers/bookmarkController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', getBookmarks);
router.post('/:contentId/toggle', toggleBookmark);

module.exports = router;
