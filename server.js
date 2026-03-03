import express from "express";
import { testConnection } from "./src/config/db.js";
import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
const app = express();

app.use(express.json());
app.use("/api", productsRoutes);
app.use("/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("EcoHomeStore Backend ok");
});

testConnection();

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});