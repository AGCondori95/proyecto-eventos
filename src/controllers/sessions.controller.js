// La autenticación llega en una entrega posterior: por ahora responde 501
export const login = (req, res) => {
  res.status(501).json({ status: "error", message: "Login no implementado" });
};
