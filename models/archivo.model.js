const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

module.exports = sequelize.define("Archivo", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(180), allowNull: false },
  nombreOriginal: { type: DataTypes.STRING(180), allowNull: false },
  mimeType: { type: DataTypes.STRING(80), allowNull: false },
  ruta: { type: DataTypes.STRING(255), allowNull: true },
  contenido: { type: DataTypes.BLOB("long"), allowNull: true },
  tamano: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
});
