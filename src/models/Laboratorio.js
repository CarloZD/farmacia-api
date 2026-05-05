import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Laboratorio = sequelize.define("Laboratorio", {
  CodLab: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  razonSocial: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  direccion: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  contacto: {
    type: DataTypes.STRING(100),
    allowNull: false
  }
}, {
  tableName: "laboratorio",
  timestamps: false
});

export default Laboratorio;
