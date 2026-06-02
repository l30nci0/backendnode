const bcrypt = require("bcryptjs");
const { Usuario, Rol } = require("../models");

const includeRol = [{ model: Rol, as: "rol", attributes: ["id", "nombre"] }];
const hidePassword = { attributes: { exclude: ["password"] } };

async function getAll(req, res, next) {
  try {
    res.json(await Usuario.findAll({ ...hidePassword, include: includeRol }));
  } catch (error) { next(error); }
}

async function get(req, res, next) {
  try {
    const usuario = await Usuario.findByPk(req.params.id, { ...hidePassword, include: includeRol });
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado." });
    res.json(usuario);
  } catch (error) { next(error); }
}

async function create(req, res, next) {
  try {
    const data = { ...req.body, password: await bcrypt.hash(req.body.password || "Temporal123!", 10) };
    const usuario = await Usuario.create(data);
    const creado = await Usuario.findByPk(usuario.id, { ...hidePassword, include: includeRol });
    res.status(201).json(creado);
  } catch (error) { next(error); }
}

async function update(req, res, next) {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado." });
    const data = { ...req.body };
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    await usuario.update(data);
    res.sendStatus(204);
  } catch (error) { next(error); }
}

async function remove(req, res, next) {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado." });
    await usuario.destroy();
    res.sendStatus(204);
  } catch (error) { next(error); }
}

module.exports = { getAll, get, create, update, delete: remove };
