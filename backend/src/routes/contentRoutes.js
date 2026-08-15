const express = require('express');
const {
  getContents,
  getCategories,
  getContentById,
} = require('../controllers/contentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All content routes are protected — register/login required first (per brief).
router.use(protect);

router.get('/', getContents);
router.get('/categories', getCategories);
router.get('/:idOrSlug', getContentById);

module.exports = router;
