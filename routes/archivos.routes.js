const router = require("express").Router();
const controller = require("../controllers/archivos.controller");
const authorize = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

router.get("/", authorize("Administrador"), controller.getAll);
router.get("/:id/detalle", authorize("Administrador"), controller.getDetalle);
router.get("/:id", authorize("Administrador"), controller.get);
router.post("/", authorize("Administrador"), upload.single("file"), controller.create);
router.put("/:id", authorize("Administrador"), controller.update);
router.delete("/:id", authorize("Administrador"), controller.delete);

module.exports = router;
