import { pool } from "../config/db.js";

export async function getAllProducts(req, res) {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id ASC");
    return res.json(result.rows);
  } catch (error) {
    console.error("getAllProducts:", error);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function getProductById(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("getProductById:", error);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function createProduct(req, res) {
  try {
    const { name, price } = req.body;

    // Validaciones
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ message: "name es obligatorio (mínimo 2 caracteres)" });
    }
    if (price === undefined || typeof price !== "number" || price < 0) {
      return res.status(400).json({ message: "price es obligatorio y debe ser número >= 0" });
    }

    const result = await pool.query(
      `INSERT INTO products (name, price)
       VALUES ($1, $2)
       RETURNING *`,
      [name.trim(), price]
    );

    return res.status(201).json({
      message: "Producto creado",
      product: result.rows[0],
    });
  } catch (error) {
    console.error("createProduct:", error);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function updateProductPut(req, res) {
  try {
    const { id } = req.params;
    const { name, price } = req.body;

    // PUT: normalmente requiere ambos campos
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ message: "name es obligatorio (mínimo 2 caracteres)" });
    }
    if (price === undefined || typeof price !== "number" || price < 0) {
      return res.status(400).json({ message: "price es obligatorio y debe ser número >= 0" });
    }

    const result = await pool.query(
      `UPDATE products
       SET name = $1, price = $2, updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [name.trim(), price, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res.json({ message: "Producto actualizado", product: result.rows[0] });
  } catch (error) {
    console.error("updateProductPut:", error);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function updateProductPatch(req, res) {
  try {
    const { id } = req.params;
    const { name, price } = req.body;

    // PATCH: permite 1 o ambos campos
    if (name !== undefined) {
      if (typeof name !== "string" || name.trim().length < 2) {
        return res.status(400).json({ message: "name debe tener mínimo 2 caracteres" });
      }
    }
    if (price !== undefined) {
      if (typeof price !== "number" || price < 0) {
        return res.status(400).json({ message: "price debe ser número >= 0" });
      }
    }

    // Si no mandan nada
    if (name === undefined && price === undefined) {
      return res.status(400).json({ message: "Debes enviar name y/o price para actualizar" });
    }

    // Actualizar solo lo enviado (COALESCE conserva lo actual)
    const result = await pool.query(
      `UPDATE products
       SET name = COALESCE($1, name),
           price = COALESCE($2, price),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [name ? name.trim() : null, price ?? null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res.json({ message: "Producto actualizado", product: result.rows[0] });
  } catch (error) {
    console.error("updateProductPatch:", error);
    return res.status(500).json({ message: "Error interno" });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    return res.json({ message: "Producto eliminado", product: result.rows[0] });
  } catch (error) {
    console.error("deleteProduct:", error);
    return res.status(500).json({ message: "Error interno" });
  }
}