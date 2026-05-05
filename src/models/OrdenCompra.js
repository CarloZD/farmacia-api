import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const OrdenCompra = sequelize.define("OrdenCompra", {
  NroOrdenC: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fechaEmision: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  Situacion: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  Total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  CodLab: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  NroFacturaProv: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  tableName: "orden_compra",
  timestamps: false
});

export default OrdenCompra;
