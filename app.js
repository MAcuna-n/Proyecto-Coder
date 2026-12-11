import express from "express";
import servicesRouter from "./routes/service.router.js";

const app = express();

// Middleware para interpretar JSON
app.use(express.json());

// Registrar las rutas de servicios
app.use("/api/services", servicesRouter);

// Ruta para verificar que el servidor funciona
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API de servicios funcionando correctamente"
  });
});

export default app;
