const bcrypt = require("bcryptjs");
const sequelize = require("../config/database");

const Rol = require("./rol.model");
const Usuario = require("./usuario.model");
const Categoria = require("./categoria.model");
const Producto = require("./producto.model");
const Archivo = require("./archivo.model");
const Bitacora = require("./bitacora.model");

Rol.hasMany(Usuario, { foreignKey: "rolId", as: "usuarios" });
Usuario.belongsTo(Rol, { foreignKey: "rolId", as: "rol" });

Categoria.belongsToMany(Producto, {
  through: "producto_categorias",
  foreignKey: "categoriaId",
  otherKey: "productoId",
  as: "productos",
});
Producto.belongsToMany(Categoria, {
  through: "producto_categorias",
  foreignKey: "productoId",
  otherKey: "categoriaId",
  as: "categorias",
});

Archivo.belongsTo(Categoria, { foreignKey: "categoriaId", as: "categoria" });
Categoria.hasMany(Archivo, { foreignKey: "categoriaId", as: "archivos" });

async function seed() {
  const [adminRol] = await Rol.findOrCreate({ where: { nombre: "Administrador" } });
  const [userRol] = await Rol.findOrCreate({ where: { nombre: "Usuario" } });

  await Usuario.findOrCreate({
    where: { email: "admin@uv.mx" },
    defaults: {
      nombre: "Administrador UV",
      password: await bcrypt.hash("Admin123!", 10),
      rolId: adminRol.id,
    },
  });
  await Usuario.findOrCreate({
    where: { email: "usuario@uv.mx" },
    defaults: {
      nombre: "Usuario Demo",
      password: await bcrypt.hash("Usuario123!", 10),
      rolId: userRol.id,
    },
  });

  const categorias = [
    { nombre: "Electronica", descripcion: "Productos electronicos", protegida: true },
    { nombre: "Libros", descripcion: "Libros y material escolar", protegida: false },
    { nombre: "Hogar", descripcion: "Articulos para casa", protegida: false },
  ];
  for (const categoria of categorias) {
    await Categoria.findOrCreate({ where: { nombre: categoria.nombre }, defaults: categoria });
  }

  const catElectronica = await Categoria.findOne({ where: { nombre: "Electronica" } });
  const [producto] = await Producto.findOrCreate({
    where: { titulo: "Laptop para desarrollo" },
    defaults: {
      descripcion: "Equipo portatil para proyectos Node.js",
      precio: 14500.0,
      existencia: 5,
    },
  });
  await producto.addCategoria(catElectronica);
}

module.exports = {
  sequelize,
  Rol,
  Usuario,
  Categoria,
  Producto,
  Archivo,
  Bitacora,
  seed,
};
