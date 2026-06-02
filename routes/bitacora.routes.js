const router = require("express").Router();
const controller = require("../controllers/bitacora.controller");
const authorize = require("../middlewares/auth.middleware");

router.get("/", authorize("Administrador"), controller.getAll);

module.exports = router;
