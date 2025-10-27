import mongoose from "mongoose";

const CorridaSchema = new mongoose.Schema({
  data: { type: Date, required: true },
  mes: { type: String, required: true }, // Novo campo: mês
  cliente: { type: String, required: true },
  partida: { type: String, required: true },
  destino: { type: String, required: true },
  valor: { type: Number, required: true }
});

export const Corrida = mongoose.model("Corrida", CorridaSchema);
