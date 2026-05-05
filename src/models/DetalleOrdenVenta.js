import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const DetalleOrdenVenta = sequelize.define("DetalleOrdenVenta", {
  NroOrdenVta: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  CodMedicamento: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  descripcionMed: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  cantidadRequerida: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "detalle_orden_venta",
  timestamps: false
});

export default DetalleOrdenVenta;
