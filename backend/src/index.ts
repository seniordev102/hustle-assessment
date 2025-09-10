// src/index.ts
import express from "express";
import cors from "cors";  // <-- Import CORS middleware
import { getItems, searchItems } from "./itemsController";

const app = express();
const port = 5000;

// Use CORS middleware to allow requests from any origin
app.use(cors());

// Middleware to handle JSON requests
app.use(express.json());

// API Routes
app.get("/api/items", getItems);
app.get("/api/items/search", searchItems);

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
