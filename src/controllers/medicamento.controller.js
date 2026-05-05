import {
  Medicamento,
  TipoMedicamento,
  Especialidad
} from "../models/index.js";
import asyncHandler from "../utils/asyncHandler.js";

export const crearMedicamento = asyncHandler(async (req, res) => {
  const {
    descripcionMed,
    fechaFabricacion,
    fechaVencimiento,
    Presentacion,
    stock,
    precioVentaUni,
    precioVentaPres,
    CodTipoMed,
    Marca,
    CodEspec
  } = req.body;

  if (
    !descripcionMed ||
    !fechaFabricacion ||
    !fechaVencimiento ||
    !Presentacion ||
    stock === undefined ||
    !precioVentaUni ||
    !precioVentaPres ||
    !CodTipoMed ||
    !Marca ||
    !CodEspec
  ) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios"
    });
  }

  const medicamento = await Medicamento.create({
    descripcionMed,
    fechaFabricacion,
    fechaVencimiento,
    Presentacion,
    stock,
    precioVentaUni,
    precioVentaPres,
    CodTipoMed,
    Marca,
    CodEspec
  });

  res.status(201).json({
    message: "Medicamento registrado correctamente",
    medicamento
  });
});

export const listarMedicamentos = asyncHandler(async (req, res) => {
  const medicamentos = await Medicamento.findAll({
    include: [
      {
        model: TipoMedicamento,
        attributes: ["descripcion"]
      },
      {
        model: Especialidad,
        attributes: ["descripcionEsp"]
      }
    ]
  });

  res.json(medicamentos);
});

export const obtenerMedicamento = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const medicamento = await Medicamento.findByPk(id);

  if (!medicamento) {
    return res.status(404).json({
      message: "Medicamento no encontrado"
    });
  }

  res.json(medicamento);
});

export const actualizarMedicamento = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const medicamento = await Medicamento.findByPk(id);

  if (!medicamento) {
    return res.status(404).json({
      message: "Medicamento no encontrado"
    });
  }

  await medicamento.update(req.body);

  res.json({
    message: "Medicamento actualizado correctamente",
    medicamento
  });
});

export const eliminarMedicamento = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const medicamento = await Medicamento.findByPk(id);

  if (!medicamento) {
    return res.status(404).json({
      message: "Medicamento no encontrado"
    });
  }

  await medicamento.destroy();

  res.json({
    message: "Medicamento eliminado correctamente"
  });
});
