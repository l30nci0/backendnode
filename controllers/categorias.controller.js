const { Categoria } = require("../models");

async function getAll(req, res, next) {
  try {
    res.json(await Categoria.findAll());
  } catch (error) { next(error); }
}

async function get(req, res, next) {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: "Categoria no encontrada." });
    res.json(categoria);
  } catch (error) { next(error); }
}

async function create(req, res, next) {
  try {
    res.status(201).json(await Categoria.create(req.body));
  } catch (error) { next(error); }
}

async function update(req, res, next) {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: "Categoria no encontrada." });
    await categoria.update(req.body);
    res.sendStatus(204);
  } catch (error) { next(error); }
}

async function remove(req, res, next) {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ message: "Categoria no encontrada." });
    if (categoria.protegida) return res.status(409).json({ message: "No se puede eliminar una categoria protegida." });
    await categoria.destroy();
    res.sendStatus(204);
  } catch (error) { next(error); }
}

module.exports = { getAll, get, create, update, delete: remove };
