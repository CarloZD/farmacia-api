import {
  TipoMedicamento,
  Especialidad,
  Laboratorio
} from "../models/index.js";
import asyncHandler from "../utils/asyncHandler.js";

export const crearTipoMedicamento = asyncHandler(async (req, res) => {
  const { descripcion } = req.body;

  if (!descripcion) {
    return res.status(400).json({
      message: "La descripción es obligatoria"
    });
  }

  const tipo = await TipoMedicamento.create({ descripcion });

  res.status(201).json({
    message: "Tipo de medicamento registrado",
    tipo
  });
});

export const listarTiposMedicamento = asyncHandler(async (req, res) => {
  const tipos = await TipoMedicamento.findAll();

  res.json(tipos);
});

export const crearEspecialidad = asyncHandler(async (req, res) => {
  const { descripcionEsp } = req.body;

  if (!descripcionEsp) {
    return res.status(400).json({
      message: "La descripción de especialidad es obligatoria"
    });
  }

  const especialidad = await Especialidad.create({ descripcionEsp });

  res.status(201).json({
    message: "Especialidad registrada",
    especialidad
  });
});

export const listarEspecialidades = asyncHandler(async (req, res) => {
  const especialidades = await Especialidad.findAll();

  res.json(especialidades);
});

export const crearLaboratorio = asyncHandler(async (req, res) => {
  const { razonSocial, direccion, telefono, email, contacto } = req.body;

  if (!razonSocial || !direccion || !telefono || !email || !contacto) {
    return res.status(400).json({
      message: "Todos los campos son obligatorios"
    });
  }

  const laboratorio = await Laboratorio.create({
    razonSocial,
    direccion,
    telefono,
    email,
    contacto
  });

  res.status(201).json({
    message: "Laboratorio registrado",
    laboratorio
  });
});

export const listarLaboratorios = asyncHandler(async (req, res) => {
  const laboratorios = await Laboratorio.findAll();

  res.json(laboratorios);
});
