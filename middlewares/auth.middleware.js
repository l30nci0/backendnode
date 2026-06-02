const { Usuario, Rol } = require("../models");
const { CLAIM_NAME, CLAIM_ROLE, createToken, remainingSeconds, verifyToken } = require("../services/jwttoken.service");

function authorize(...roles) {
  return async (req, res, next) => {
    try {
      const header = req.headers.authorization || "";
      const [scheme, token] = header.split(" ");
      if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ message: "No autorizado. Envie un token Bearer." });
      }

      const payload = verifyToken(token);
      const userRole = payload[CLAIM_ROLE];
      if (roles.length && !roles.includes(userRole)) {
        return res.status(403).json({ message: "No tiene permisos para realizar esta accion." });
      }

      req.user = {
        id: payload.usuarioId,
        email: payload[CLAIM_NAME],
        rol: userRole,
      };

      const seconds = remainingSeconds(token);
      if (seconds > 0 && seconds <= 300) {
        const usuario = await Usuario.findByPk(payload.usuarioId, { include: [{ model: Rol, as: "rol" }] });
        if (usuario) res.set("Set-Authorization", `Bearer ${createToken(usuario)}`);
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "Token invalido o expirado." });
    }
  };
}

module.exports = authorize;
