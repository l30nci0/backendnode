const { Producto, Categoria } = require("../models");

async function getAll(req, res, next) {
  try {
    const where = req.query.s ? { titulo: require("sequelize").where(require("sequelize").fn("LOWER", require("sequelize").col("titulo")), "LIKE", `%${req.query.s.toLowerCase()}%`) } : undefined;
    res.json(await Producto.findAll({ where, include: [{ model: Categoria, as: "categorias" }] }));
  } catch (error) { next(error); }
}

async function get(req, res, next) {
  try {
    const producto = await Producto.findByPk(req.params.id, { include: [{ model: Categoria, as: "categorias" }] });
    if (!producto) return res.status(404).json({ message: "Producto no encontrado." });
    res.json(producto);
  } catch (error) { next(error); }
}

async function create(req, res, next) {
  try {
    const producto = await Producto.create(req.body);
    res.status(201).json(producto);
  } catch (error) { next(error); }
}

async function update(req, res, next) {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: "Producto no encontrado." });
    await producto.update(req.body);
    res.sendStatus(204);
  } catch (error) { next(error); }
}

async function remove(req, res, next) {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ message: "Producto no encontrado." });
    await producto.destroy();
    res.sendStatus(204);
  } catch (error) { next(error); }
}

async function asignaCategoria(req, res, next) {
  try {
    const producto = await Producto.findByPk(req.params.id);
    const categoria = await Categoria.findByPk(req.params.categoriaId);
    if (!producto || !categoria) return res.status(404).json({ message: "Producto o categoria no encontrados." });
    await producto.addCategoria(categoria);
    res.sendStatus(204);
  } catch (error) { next(error); }
}

async function eliminaCategoria(req, res, next) {
  try {
    const producto = await Producto.findByPk(req.params.id);
    const categoria = await Categoria.findByPk(req.params.categoriaId);
    if (!producto || !categoria) return res.status(404).json({ message: "Producto o categoria no encontrados." });
    await producto.removeCategoria(categoria);
    res.sendStatus(204);
  } catch (error) { next(error); }
}

module.exports = { getAll, get, create, update, delete: remove, asignaCategoria, eliminaCategoria };
