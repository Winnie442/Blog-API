require('dotenv').config();
const express = require('express');
const pino = require('pino');
const pinoHttp = require('pino-http');

const connectDB = require('./config/connectDB');
const articleRoutes = require('./routes/articleRoutes');

const app = express();
const logger = pino();

// Connect to MongoDB Atlas
connectDB();

// Core Middleware
app.use(express.json());
app.use(pinoHttp({ logger }));

// Health check route (helpful when deploying to Render)
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Blog API is running' });
});

// Mount Article Routes
app.use('/articles', articleRoutes);

// Central Error Handler (MUST be placed after all routes)
app.use((err, req, res, next) => {
  logger.error({ err }, 'Error occurred');

  // Handle invalid MongoDB ObjectID format
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid article ID format' });
  }

  res.status(500).json({ error: 'Server error!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});