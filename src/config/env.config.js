import "dotenv/config";

if (!process.env.MONGO_URL) {
  throw new Error("Falta la variable de entorno MONGO_URL (ver .env.example)");
}

export const config = {
  port: Number(process.env.PORT || 8080),
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUrl: process.env.MONGO_URL,
};
