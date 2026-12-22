import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  // unique crea un índice en MongoDB: evita duplicados aunque lleguen dos registros a la vez
  email: { type: String, required: true, unique: true },
  // Siempre el hash, nunca el texto plano
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "organizer", "admin"], default: "user" },
});

export default mongoose.model("User", userSchema);
