const { Bitacora } = require("../models");

async function getAll(req, res, next) {
  try {
    res.json(await Bitacora.findAll({ order: [["createdAt", "DESC"]], limit: 200 }));
  } catch (error) { next(error); }
}

module.exports = { getAll };
