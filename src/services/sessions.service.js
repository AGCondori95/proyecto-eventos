import * as usersRepository from "../repositories/users.repository.js";
import { hashPassword } from "../utils/hash.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const MIN_PASSWORD_LENGTH = 8;
// bcrypt ignora lo que pase de 72 bytes: se rechaza en lugar de truncar en silencio
const MAX_PASSWORD_BYTES = 72;

// Error con status: el middleware de errores lo responde con ese status y su mensaje
const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

const isFilledString = (value) =>
  typeof value === "string" && value.trim() !== "";

export const register = async (body = {}) => {
  // Solo se leen estos campos: un role enviado en el body se ignora
  const { first_name, last_name, email, password } = body;

  if (![first_name, last_name, email, password].every(isFilledString)) {
    throw httpError(400, "Faltan campos obligatorios");
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    throw httpError(400, "El email no tiene un formato válido");
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw httpError(
      400,
      `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`,
    );
  }
  if (Buffer.byteLength(password) > MAX_PASSWORD_BYTES) {
    throw httpError(400, "La contraseña es demasiado larga");
  }
  if (await usersRepository.findUserByEmail(normalizedEmail)) {
    throw httpError(409, "El email ya está registrado");
  }

  try {
    const user = await usersRepository.createUser({
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      email: normalizedEmail,
      password: await hashPassword(password),
    });

    return {
      id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role,
    };
  } catch (error) {
    // 11000: otro registro con el mismo email se guardó entre la búsqueda y el create
    if (error.code === 11000) {
      throw httpError(409, "El email ya está registrado");
    }
    throw error;
  }
};
