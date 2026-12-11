import express from "express";
import { configuracion } from "./src/config/env.config.js";

const app = express();

app.use(express.json());

app.listen(configuracion.port, () => {
	console.log(`Servidor corriendo en el puerto ${configuracion.port} (${configuracion.nodeEnv})`);
});

export default app;
