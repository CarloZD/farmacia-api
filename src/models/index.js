import sequelize from "../config/database.js";

import Usuario from "./Usuario.js";
import TipoMedicamento from "./TipoMedicamento.js";
import Especialidad from "./Especialidad.js";
import Laboratorio from "./Laboratorio.js";
import Medicamento from "./Medicamento.js";
import OrdenCompra from "./OrdenCompra.js";
import DetalleOrdenCompra from "./DetalleOrdenCompra.js";
import OrdenVenta from "./OrdenVenta.js";
import DetalleOrdenVenta from "./DetalleOrdenVenta.js";

TipoMedicamento.hasMany(Medicamento, {
  foreignKey: "CodTipoMed"
});

Medicamento.belongsTo(TipoMedicamento, {
  foreignKey: "CodTipoMed"
});

Especialidad.hasMany(Medicamento, {
  foreignKey: "CodEspec"
});

Medicamento.belongsTo(Especialidad, {
  foreignKey: "CodEspec"
});

Laboratorio.hasMany(OrdenCompra, {
  foreignKey: "CodLab"
});

OrdenCompra.belongsTo(Laboratorio, {
  foreignKey: "CodLab"
});

OrdenCompra.hasMany(DetalleOrdenCompra, {
  foreignKey: "NroOrdenC"
});

DetalleOrdenCompra.belongsTo(OrdenCompra, {
  foreignKey: "NroOrdenC"
});

Medicamento.hasMany(DetalleOrdenCompra, {
  foreignKey: "CodMedicamento"
});

DetalleOrdenCompra.belongsTo(Medicamento, {
  foreignKey: "CodMedicamento"
});

OrdenVenta.hasMany(DetalleOrdenVenta, {
  foreignKey: "NroOrdenVta"
});

DetalleOrdenVenta.belongsTo(OrdenVenta, {
  foreignKey: "NroOrdenVta"
});

Medicamento.hasMany(DetalleOrdenVenta, {
  foreignKey: "CodMedicamento"
});

DetalleOrdenVenta.belongsTo(Medicamento, {
  foreignKey: "CodMedicamento"
});

export {
  sequelize,
  Usuario,
  TipoMedicamento,
  Especialidad,
  Laboratorio,
  Medicamento,
  OrdenCompra,
  DetalleOrdenCompra,
  OrdenVenta,
  DetalleOrdenVenta
};
