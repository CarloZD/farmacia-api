import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Medicamento = sequelize.define("Medicamento", {
  CodMedicamento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  descripcionMed: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  fechaFabricacion: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  fechaVencimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  Presentacion: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  precioVentaUni: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  precioVentaPres: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  CodTipoMed: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  Marca: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  CodEspec: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "medicamento",
  timestamps: false
});

export default Medicamento;
