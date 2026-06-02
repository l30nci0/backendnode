const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

module.exports = sequelize.define("Bitacora", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  usuario: { type: DataTypes.STRING(120), allowNull: true },
  rol: { type: DataTypes.STRING(40), allowNull: true },
  metodo: { type: DataTypes.STRING(10), allowNull: false },
  ruta: { type: DataTypes.STRING(255), allowNull: false },
  ip: { type: DataTypes.STRING(60), allowNull: true },
  descripcion: { type: DataTypes.STRING(255), allowNull: true },
});
