import {
  sequelize,
  OrdenCompra,
  DetalleOrdenCompra,
  Medicamento,
  Laboratorio
} from "../models/index.js";
import asyncHandler from "../utils/asyncHandler.js";

export const registrarCompra = asyncHandler(async (req, res) => {
  const {
    fechaEmision,
    Situacion,
    CodLab,
    NroFacturaProv,
    detalles
  } = req.body;

  if (!fechaEmision || !Situacion || !CodLab || !NroFacturaProv || !detalles) {
    return res.status(400).json({
      message: "Los datos de la compra son obligatorios"
    });
  }

  if (!Array.isArray(detalles) || detalles.length === 0) {
    return res.status(400).json({
      message: "Debe enviar al menos un detalle de compra"
    });
  }

  const laboratorio = await Laboratorio.findByPk(CodLab);

  if (!laboratorio) {
    return res.status(404).json({
      message: "Laboratorio no encontrado"
    });
  }

  const transaction = await sequelize.transaction();

  const total = detalles.reduce((suma, item) => {
    return suma + Number(item.cantidad) * Number(item.precio);
  }, 0);

  const ordenCompra = await OrdenCompra.create({
    fechaEmision,
    Situacion,
    Total: total.toFixed(2),
    CodLab,
    NroFacturaProv
  }, { transaction });

  for (const item of detalles) {
    const medicamento = await Medicamento.findByPk(item.CodMedicamento, {
      transaction
    });

    if (!medicamento) {
      await transaction.rollback();

      return res.status(404).json({
        message: `Medicamento con código ${item.CodMedicamento} no encontrado`
      });
    }

    const monto = Number(item.cantidad) * Number(item.precio);

    await DetalleOrdenCompra.create({
      NroOrdenC: ordenCompra.NroOrdenC,
      CodMedicamento: item.CodMedicamento,
      descripcion: item.descripcion || medicamento.descripcionMed,
      cantidad: item.cantidad,
      precio: item.precio,
      montouni: monto.toFixed(2)
    }, { transaction });

    const nuevoStock = Number(medicamento.stock) + Number(item.cantidad);

    await medicamento.update({
      stock: nuevoStock
    }, { transaction });
  }

  await transaction.commit();

  res.status(201).json({
    message: "Compra registrada correctamente. El stock fue actualizado",
    ordenCompra
  });
});

export const listarCompras = asyncHandler(async (req, res) => {
  const compras = await OrdenCompra.findAll({
    include: [
      {
        model: Laboratorio
      },
      {
        model: DetalleOrdenCompra,
        include: [Medicamento]
      }
    ]
  });

  res.json(compras);
});
