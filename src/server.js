import app from "./app.js";
import { config } from "./config/env.config.js";

app.listen(config.port, (error) => {
  // Express 5 pasa al callback el error de listen (por ejemplo, puerto ocupado)
  if (error) throw error;
  console.log(
    `Servidor escuchando en http://localhost:${config.port} (${config.nodeEnv})`,
  );
});
