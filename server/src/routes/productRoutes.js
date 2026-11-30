import express from "express";
import db from "../config/database.js";

const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
  try {
    const [products] = await db.execute(`
      SELECT products.*, categories.name AS category_name
      FROM products
      LEFT JOIN categories
      ON products.category_id = categories.id
    `);

    res.json({ success: true, products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// Get one product using its slug
router.get("/:slug", async (req, res) => {
  try {
    const [products] = await db.execute(`
      SELECT products.*, categories.name AS category_name
      FROM products
      LEFT JOIN categories
      ON products.category_id = categories.id
      WHERE products.slug = ?
    `, [req.params.slug]);

    if (products.length === 0) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      product: products[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch product"
    });
  }
});

export default router;