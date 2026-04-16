import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database";

export const Libro = sequelize.define("Libro", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  categoria_id: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: "libros",
  timestamps: false
});