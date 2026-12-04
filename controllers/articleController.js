const Article = require('../models/Article');

// POST - Create a new article
const createArticle = async (req, res, next) => {
  try {
    const newArticle = await Article.create({
      ...req.body,
    userId: req.userId,
  });
    if (req.log) req.log.info({ articleId: newArticle._id }, 'New article created');
    res.status(201).json(newArticle);
  } catch (err) {
    next(err);
  }
};

// GET - Fetch all articles
const getAllArticles = async (req, res, next) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.status(200).json(articles);
  } catch (err) {
    next(err);
  }
};

// GET - Fetch a single article by ID
const getArticleById = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.status(200).json(article);
  } catch (err) {
    next(err);
  }
};

// PUT - Update an existing article by ID
const updateArticle = async (req, res, next) => {
  try {
    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedArticle) {
      return res.status(404).json({ message: 'Article not found' });
    }
    if (req.log) req.log.info({ articleId: updatedArticle._id }, 'Article updated');
    res.status(200).json(updatedArticle);
  } catch (err) {
    next(err);
  }
};

// Inside deleteArticle
// const article = await Article.findById(req.params.id);
// if (!article) {
//   return res.status(404).json({ error: 'Article not found' });
// }
// if (article.userId.toString() !== req.userId) {
//   return res.status(403).json({ error: 'Forbidden: You can only delete your own articles' });
// }

// await article.deleteOne();
// res.status(200).json({ message: 'Article deleted successfully' });

// DELETE - Remove an article by ID
const deleteArticle = async (req, res, next) => {
  try {
    const deletedArticle = await Article.findByIdAndDelete(req.params.id);
    if (!deletedArticle) {
      return res.status(404).json({ message: 'Article not found' });
    }
    if (article.userId.toString() !== req.userId) {
  return res.status(403).json({ error: 'Forbidden: You can only delete your own articles' });
}
    if (req.log) req.log.info({ articleId: deletedArticle._id }, 'Article deleted');
    res.status(200).json({ message: 'Article deleted successfully' });
  } catch (err) {
    next(err);
  }
};

// GET (Bonus) - Search articles by keyword (?q=keyword)
const searchArticles = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: 'Please provide a search keyword (?q=...)' });
    }

    const articles = await Article.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
      ],
    });

    res.status(200).json(articles);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
  deleteArticle,
  searchArticles,
};


  