import {
  sequelize,
  OrdenVenta,
  DetalleOrdenVenta,
  Medicamento
} from "../models/index.js";
import asyncHandler from "../utils/asyncHandler.js";

export const registrarVenta = asyncHandler(async (req, res) => {
  const {
    fechaEmision,
    Motivo,
    Situacion,
    detalles
  } = req.body;

  if (!fechaEmision || !Motivo || !Situacion || !detalles) {
    return res.status(400).json({
      message: "Los datos de la venta son obligatorios"
    });
  }

  if (!Array.isArray(detalles) || detalles.length === 0) {
    return res.status(400).json({
      message: "Debe enviar al menos un detalle de venta"
    });
  }

  const transaction = await sequelize.transaction();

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

    if (Number(medicamento.stock) < Number(item.cantidadRequerida)) {
      await transaction.rollback();

      return res.status(400).json({
        message: `Stock insuficiente para ${medicamento.descripcionMed}`,
        stockDisponible: medicamento.stock
      });
    }
  }

  const ordenVenta = await OrdenVenta.create({
    fechaEmision,
    Motivo,
    Situacion
  }, { transaction });

  for (const item of detalles) {
    const medicamento = await Medicamento.findByPk(item.CodMedicamento, {
      transaction
    });

    await DetalleOrdenVenta.create({
      NroOrdenVta: ordenVenta.NroOrdenVta,
      CodMedicamento: item.CodMedicamento,
      descripcionMed: item.descripcionMed || medicamento.descripcionMed,
      cantidadRequerida: item.cantidadRequerida
    }, { transaction });

    const nuevoStock = Number(medicamento.stock) - Number(item.cantidadRequerida);

    await medicamento.update({
      stock: nuevoStock
    }, { transaction });
  }

  await transaction.commit();

  res.status(201).json({
    message: "Venta registrada correctamente. El stock fue descontado",
    ordenVenta
  });
});

export const listarVentas = asyncHandler(async (req, res) => {
  const ventas = await OrdenVenta.findAll({
    include: [
      {
        model: DetalleOrdenVenta,
        include: [Medicamento]
      }
    ]
  });

  res.json(ventas);
});
