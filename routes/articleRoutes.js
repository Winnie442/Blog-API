const express = require('express');
const router = express.Router();
const articleController = require ('../controllers/articleController');
const validateArticle = require('../middlewares/validateArticle');
const requireAuth = require('../middlewares/requireAuth');

// Gatekeeper: Every route below this line requires a valid JWT token
router.use(requireAuth);


// Bonus: Search route (MUST be placed above '/:id')
router.get('/article', (req, res) => {
  res.send('Article route');
});

// Core 6 CRUD routes
router.post('/', validateArticle, articleController.createArticle);
router.get('/search', articleController.searchArticles);
router.get('/', articleController.getAllArticles);
router.get('/:id', articleController.getArticleById);
router.put('/:id', validateArticle, articleController.updateArticle);
router.delete('/:id', articleController.deleteArticle);

module.exports = router;