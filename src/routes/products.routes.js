import { Router } from "express";
import { pool } from "../config/db.js";
import { authJWT } from "../middlewares/authJWT.js";
import { authorizeRole } from "../middlewares/authorizableRole.js";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProductPut,
  updateProductPatch,
  deleteProduct
} from "../controllers/products.controller.js";
const router = Router();

router.get("/products",getAllProducts ,async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error GET /products:", error);
    res.status(500).json({ message: "Error consultando productos" });
  }
});
router.get("/products/:id", getProductById);
// PROTEGIDAS
router.post("/products", authJWT, authorizeRole("admin"),createProduct, async (req, res) => {
  res.json({ message: "Crear producto (solo admin)" });
});

router.put("/products/:id", authJWT, authorizeRole("admin"),updateProductPut, async (req, res) => {
  res.json({ message: "Actualizar producto (solo admin)" });
});

router.patch("/products/:id", authJWT, authorizeRole("admin"),updateProductPatch, async (req, res) => {
  res.json({ message: "Actualizar producto (solo admin)" });
});

router.delete("/products/:id", authJWT, authorizeRole("admin"),deleteProduct, async (req, res) => {
  res.json({ message: "Eliminar producto (solo admin)" });
});
export default router;