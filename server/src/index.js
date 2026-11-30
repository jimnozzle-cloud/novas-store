import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "NOVA API is running" });
});

app.use("/api/products", productRoutes);

app.listen(process.env.PORT || 5000, "0.0.0.0", () => {
  console.log("NOVA API running!");
});