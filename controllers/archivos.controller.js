const fs = require("fs");
const { Archivo, Categoria } = require("../models");

async function getAll(req, res, next) {
  try {
    res.json(await Archivo.findAll({ attributes: { exclude: ["contenido"] }, include: [{ model: Categoria, as: "categoria" }] }));
  } catch (error) { next(error); }
}

async function getDetalle(req, res, next) {
  try {
    const archivo = await Archivo.findByPk(req.params.id, { attributes: { exclude: ["contenido"] }, include: [{ model: Categoria, as: "categoria" }] });
    if (!archivo) return res.status(404).json({ message: "Archivo no encontrado." });
    res.json(archivo);
  } catch (error) { next(error); }
}

async function get(req, res, next) {
  try {
    const archivo = await Archivo.findByPk(req.params.id);
    if (!archivo) return res.status(404).json({ message: "Archivo no encontrado." });
    if (archivo.contenido) {
      res.set("Content-Type", archivo.mimeType);
      return res.send(archivo.contenido);
    }
    return res.download(archivo.ruta, archivo.nombreOriginal);
  } catch (error) { next(error); }
}

async function create(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ message: "Debe adjuntar un archivo en el campo file." });
    const inDb = process.env.FILES_IN_DB === "true";
    const archivo = await Archivo.create({
      nombre: req.body.nombre || req.file.originalname,
      nombreOriginal: req.file.originalname,
      mimeType: req.file.mimetype,
      ruta: inDb ? null : req.file.path,
      contenido: inDb ? fs.readFileSync(req.file.path) : null,
      tamano: req.file.size,
      categoriaId: req.body.categoriaId || null,
    });
    res.status(201).json(archivo);
  } catch (error) { next(error); }
}

async function update(req, res, next) {
  try {
    const archivo = await Archivo.findByPk(req.params.id);
    if (!archivo) return res.status(404).json({ message: "Archivo no encontrado." });
    await archivo.update({ nombre: req.body.nombre ?? archivo.nombre, categoriaId: req.body.categoriaId ?? archivo.categoriaId });
    res.sendStatus(204);
  } catch (error) { next(error); }
}

async function remove(req, res, next) {
  try {
    const archivo = await Archivo.findByPk(req.params.id);
    if (!archivo) return res.status(404).json({ message: "Archivo no encontrado." });
    if (archivo.ruta && fs.existsSync(archivo.ruta)) fs.unlinkSync(archivo.ruta);
    await archivo.destroy();
    res.sendStatus(204);
  } catch (error) { next(error); }
}

module.exports = { getAll, getDetalle, get, create, update, delete: remove };
