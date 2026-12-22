import * as sessionsService from "../services/sessions.service.js";

export const register = async (req, res) => {
  const user = await sessionsService.register(req.body);
  res.status(201).json({ status: "success", payload: user });
};

// El login llega en una entrega posterior: por ahora responde 501
export const login = (req, res) => {
  res.status(501).json({ status: "error", message: "Login no implementado" });
};
