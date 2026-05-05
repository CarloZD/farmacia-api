import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const DetalleOrdenCompra = sequelize.define("DetalleOrdenCompra", {
  NroOrdenC: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  CodMedicamento: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  descripcion: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  montouni: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  tableName: "detalle_orden_compra",
  timestamps: false
});

export default DetalleOrdenCompra;
