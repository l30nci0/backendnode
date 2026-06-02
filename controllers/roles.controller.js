const { Rol } = require("../models");

async function getAll(req, res, next) {
  try {
    res.json(await Rol.findAll());
  } catch (error) { next(error); }
}

module.exports = { getAll };
