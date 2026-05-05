import { Router } from "express";
import verificarToken from "../middleware/auth.middleware.js";
import validarRol from "../middleware/role.middleware.js";
import {
  crearMedicamento,
  listarMedicamentos,
  obtenerMedicamento,
  actualizarMedicamento,
  eliminarMedicamento
} from "../controllers/medicamento.controller.js";

const router = Router();

router.post(
  "/",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  crearMedicamento
);

router.get(
  "/",
  verificarToken,
  validarRol("ADMIN", "VENDEDOR", "ALMACEN"),
  listarMedicamentos
);

router.get(
  "/:id",
  verificarToken,
  validarRol("ADMIN", "VENDEDOR", "ALMACEN"),
  obtenerMedicamento
);

router.put(
  "/:id",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  actualizarMedicamento
);

router.delete(
  "/:id",
  verificarToken,
  validarRol("ADMIN"),
  eliminarMedicamento
);

export default router;
