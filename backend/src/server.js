import express from "express";

import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";

import { connectDB } from "./config/db.js";
import { rateLimitMiddleware } from "./middleware/rateLimitMiddleware.js";

import cors from "cors";

import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


app.use(cors(
  {origin: "http://localhost:5173",}
));
app.use("/api/notes", rateLimitMiddleware);
app.use(express.json());
app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") {
  const __dirname = path.resolve();
  app.use(express.static(path.join(__dirname, "frontend/dist")));
  
  app.get(/(.*)/, (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}




connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});
