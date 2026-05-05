import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import {
  sequelize
} from "./models/index.js";

import authRoutes from "./routes/auth.routes.js";
import medicamentoRoutes from "./routes/medicamento.routes.js";
import compraRoutes from "./routes/compra.routes.js";
import ventaRoutes from "./routes/venta.routes.js";
import catalogoRoutes from "./routes/catalogo.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API REST Farmacia funcionando correctamente"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/medicamentos", medicamentoRoutes);
app.use("/api/compras", compraRoutes);
app.use("/api/ventas", ventaRoutes);
app.use("/api/catalogo", catalogoRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
});
