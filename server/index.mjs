// Load environment variables from .env
import "./loadEnvironment.mjs";

import express from "express";
import cors from "cors";
import db from "./db/conn.mjs";
import posts from "./routes/posts.mjs";

const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/posts", posts);

// Global error handling
app.use(function (err, _req, res, _next) {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

// Start server after confirming DB is available
if (!db) {
  console.error("❌ No database connection. Check ATLAS_URI in .env.");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
