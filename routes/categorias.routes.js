const router = require("express").Router();
const controller = require("../controllers/categorias.controller");
const authorize = require("../middlewares/auth.middleware");

router.get("/", authorize("Administrador", "Usuario"), controller.getAll);
router.get("/:id", authorize("Administrador", "Usuario"), controller.get);
router.post("/", authorize("Administrador"), controller.create);
router.put("/:id", authorize("Administrador"), controller.update);
router.delete("/:id", authorize("Administrador"), controller.delete);

module.exports = router;
