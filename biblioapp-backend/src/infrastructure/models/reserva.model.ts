import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database";

export const Reserva = sequelize.define("Reserva", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario_id: {
    type: DataTypes.INTEGER
  },
  libro_id: {
    type: DataTypes.INTEGER
  },
  fecha_reserva: {
    type: DataTypes.DATE
  },
  fecha_devolucion: {
    type: DataTypes.DATE
  },
  estado: {
    type: DataTypes.STRING
  }
}, {
  tableName: "reservas",
  timestamps: false
});