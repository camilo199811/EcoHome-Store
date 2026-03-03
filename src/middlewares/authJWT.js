import jwt from "jsonwebtoken";

export function authJWT(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];

    // Debe venir: "Bearer <token>"
    if (!authHeader) {
      return res.status(401).json({ message: "Token requerido (Authorization header)" });
    }

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ message: "Formato inválido. Usa: Authorization: Bearer <token>" });
    }

    const token = parts[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos datos del usuario en la request para usarlos luego
    req.user = decoded; // { id, role, iat, exp }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}