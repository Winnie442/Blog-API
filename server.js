require("dotenv").config();
const express = require("express");
const PORT = process.env.PORT
const pino = require("pino");
const pinoHttp = require("pino-http");

const connectDB = require("./config/connectDB");
const authRoutes = require("./routes/authroutes");
const articleRoutes = require("./routes/articleRoutes");

const app = express();
const logger = pino();

// 1. Core Middleware FIRST (must come before routes)
app.use(express.json());
app.use(pinoHttp({ logger }));

// 2. Routes SECOND
app.get("/", (req, res) => {
  res.status(200).json({ message: "Blog API is running" });
});

app.use("/auth", authRoutes);
app.use("/articles", articleRoutes);

// 3. Central Error Handler LAST
app.use((err, req, res, next) => {
  logger.error({ err }, "Error occurred");

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid article ID format" });
  }

  res.status(500).json({ error: "Server error!" });
});


connectDB()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);                  
    process.exit(1);
  });