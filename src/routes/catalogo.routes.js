import { Router } from "express";
import verificarToken from "../middleware/auth.middleware.js";
import validarRol from "../middleware/role.middleware.js";
import {
  crearTipoMedicamento,
  listarTiposMedicamento,
  crearEspecialidad,
  listarEspecialidades,
  crearLaboratorio,
  listarLaboratorios
} from "../controllers/catalogo.controller.js";

const router = Router();

router.post(
  "/tipos",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  crearTipoMedicamento
);

router.get(
  "/tipos",
  verificarToken,
  listarTiposMedicamento
);

router.post(
  "/especialidades",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  crearEspecialidad
);

router.get(
  "/especialidades",
  verificarToken,
  listarEspecialidades
);

router.post(
  "/laboratorios",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  crearLaboratorio
);

router.get(
  "/laboratorios",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  listarLaboratorios
);

export default router;
