import dotenv from "dotenv";

dotenv.config();

const requiredVariables = ["PORT", "NODE_ENV"];
const missingVariables = requiredVariables.filter((name) => !process.env[name]?.trim());

if (missingVariables.length > 0) {
    throw new Error(
        `Faltan variables de entorno obligatorias: ${missingVariables.join(", ")}. ` +
        "Definilas en el archivo .env o en el entorno antes de iniciar."
    );
}

export const configuracion = {
    port: process.env.PORT,
    nodeEnv: process.env.NODE_ENV
};