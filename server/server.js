import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables first.
dotenv.config({
  path: path.join(__dirname, ".env")
});

const app = express();

app.use(cors());

app.use(
  express.json({
    limit: "32kb"
  })
);

// Import routes after loading .env.
const { default: chatRoutes } = await import(
  "./routes/chat.js"
);

app.use("/api/chat", chatRoutes);

app.get("/", (_req, res) => {
  res.send("GameArea chat server is running.");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Chat server listening on port ${PORT}`);
});