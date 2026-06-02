const bcrypt = require("bcryptjs");
const { Usuario, Rol } = require("../models");
const { createToken, remainingSeconds } = require("../services/jwttoken.service");

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const usuario = await Usuario.findOne({ where: { email }, include: [{ model: Rol, as: "rol" }] });
    if (!usuario || !usuario.activo || !(await bcrypt.compare(password, usuario.password))) {
      return res.status(401).json({ message: "Credenciales incorrectas." });
    }
    res.json({ token: createToken(usuario), usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol.nombre } });
  } catch (error) {
    next(error);
  }
}

function tiempo(req, res) {
  const token = (req.headers.authorization || "").split(" ")[1];
  res.json({ segundosRestantes: remainingSeconds(token) });
}

module.exports = { login, tiempo };
