require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("./swagger-output.json");
const { sequelize, seed } = require("./models");
const bitacora = require("./middlewares/bitacora.middleware");
const errorHandler = require("./middlewares/errorhandler.middleware");
const authorize = require("./middlewares/auth.middleware");
const authController = require("./controllers/auth.controller");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/evidencias", express.static(path.join(__dirname, "evidencias")));
app.use(bitacora);

app.get("/", (req, res) => {
  res.json({ message: "API Backend Node.js funcionando correctamente." });
});

app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.use("/api/auth", require("./routes/auth.routes"));
app.get("/api/tiempo", authorize("Administrador", "Usuario"), authController.tiempo);
app.use("/api/categorias", require("./routes/categorias.routes"));
app.use("/api/productos", require("./routes/productos.routes"));
app.use("/api/usuarios", require("./routes/usuarios.routes"));
app.use("/api/roles", require("./routes/roles.routes"));
app.use("/api/archivos", require("./routes/archivos.routes"));
app.use("/api/bitacora", require("./routes/bitacora.routes"));
app.use(errorHandler);

async function start() {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  await seed();
  app.listen(port, () => {
    console.log(`Aplicacion de ejemplo escuchando en http://localhost:${port}`);
    console.log(`Documentacion Swagger disponible en http://localhost:${port}/swagger`);
  });
}

if (require.main === module) {
  start().catch((error) => {
    console.error("No se pudo iniciar la aplicacion:", error);
    process.exit(1);
  });
}

module.exports = app;
