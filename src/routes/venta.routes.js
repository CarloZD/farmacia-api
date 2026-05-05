import { Router } from "express";
import verificarToken from "../middleware/auth.middleware.js";
import validarRol from "../middleware/role.middleware.js";
import {
  registrarVenta,
  listarVentas
} from "../controllers/venta.controller.js";

const router = Router();

router.post(
  "/",
  verificarToken,
  validarRol("ADMIN", "VENDEDOR"),
  registrarVenta
);

router.get(
  "/",
  verificarToken,
  validarRol("ADMIN", "VENDEDOR"),
  listarVentas
);

export default router;
