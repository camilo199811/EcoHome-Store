import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

export async function testConnection() {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("Conexion exitosa:", res.rows[0]);
  } catch (err) {
    console.error("Error en DB:", err);
  }
}