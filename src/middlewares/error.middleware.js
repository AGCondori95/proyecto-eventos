// Los 4 parámetros son obligatorios: así Express lo reconoce como manejador de errores
export const errorHandler = (error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ status: "error", message: "JSON mal formado" });
  }
  if (error.status) {
    return res
      .status(error.status)
      .json({ status: "error", message: error.message });
  }
  console.error(error);
  res
    .status(500)
    .json({ status: "error", message: "Error interno del servidor" });
};
