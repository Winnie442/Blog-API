const express = require('express');
const router = express.Router();

const validateArticle = require('../middlewares/validateArticle');
const {
  createArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
  searchArticles,
} = require('../controllers/articleController');

// Bonus: Search route (MUST be placed above '/:id')
router.get('/search', searchArticles);

// Core 5 CRUD routes
router.post('/', validateArticle, createArticle);
router.get('/', getAllArticles);
router.get('/:id', getArticleById);
router.put('/:id', validateArticle, updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;