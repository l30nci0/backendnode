const router = require("express").Router();
const controller = require("../controllers/auth.controller");
const authorize = require("../middlewares/auth.middleware");

router.post("/", controller.login);
router.get("/", controller.login);
router.get("/tiempo", authorize("Administrador", "Usuario"), controller.tiempo);

module.exports = router;
