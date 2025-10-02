const express = require("express");
const app = express();
const PORT = 3001;

// Ruta principal
app.get("/", (req, res) => {
  res.send("¡Servidor funcionando en Express! 🚀");
});

// Ruta de prueba
app.get("/api/hello", (req, res) => {
  res.json({ mensaje: "Hola desde el backend 👋" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
