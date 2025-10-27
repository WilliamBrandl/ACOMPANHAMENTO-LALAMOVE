import mongoose from "mongoose";

export async function conectarMongo() {
  try {
    await mongoose.connect("mongodb+srv://WilliamHartwig:07Abril87@cluster0.f6iml2s.mongodb.net/");
    console.log("✅ Conectado ao MongoDB com sucesso!");
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:", error.message);
  }
}
