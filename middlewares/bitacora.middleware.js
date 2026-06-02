const requestIp = require("request-ip");
const { Bitacora } = require("../models");

async function bitacora(req, res, next) {
  res.on("finish", async () => {
    try {
      if (req.path.startsWith("/swagger")) return;
      await Bitacora.create({
        usuario: req.user?.email || "anonimo",
        rol: req.user?.rol || null,
        metodo: req.method,
        ruta: req.originalUrl,
        ip: requestIp.getClientIp(req),
        descripcion: `HTTP ${res.statusCode}`,
      });
    } catch (error) {
      console.error("No se pudo registrar bitacora:", error.message);
    }
  });
  next();
}

module.exports = bitacora;
