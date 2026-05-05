import { Router } from "express";
import verificarToken from "../middleware/auth.middleware.js";
import validarRol from "../middleware/role.middleware.js";
import {
  registrarCompra,
  listarCompras
} from "../controllers/compra.controller.js";

const router = Router();

router.post(
  "/",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  registrarCompra
);

router.get(
  "/",
  verificarToken,
  validarRol("ADMIN", "ALMACEN"),
  listarCompras
);

export default router;
