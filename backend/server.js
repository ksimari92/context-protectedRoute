const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "mi_secreto_super_seguro_2024";

// Base de datos simulada (un solo usuario)
const USERS = [
  {
    id: 1,
    username: "admin",
    password: "1234", // En producción usar bcrypt
    name: "Administrador",
    role: "admin",
  },
  {
    id: 2,
    username: "Karen",
    password: "1234", // En producción usar bcrypt
    name: "Karen",
    role: "usuario",
  },
];

// Middleware para verificar JWT
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
}

// POST /api/login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Credenciales incorrectas" });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
  });
});

// GET /api/profile (protegida)
app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    message: "Ruta protegida - acceso concedido",
    user: req.user,
  });
});

// GET /api/dashboard-data (protegida)
app.get("/api/dashboard-data", verifyToken, (req, res) => {
  res.json({
    message: "Datos del dashboard",
    stats: {
      usuarios: 150,
      ventas: 42000,
      proyectos: 8,
    },
    user: req.user,
  });
});

app.listen(4000, () => {
  console.log("✅ Servidor corriendo en http://localhost:4000");
  console.log("👤 Usuario: admin | Contraseña: 1234");
});
