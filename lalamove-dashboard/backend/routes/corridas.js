import express from "express";
const router = express.Router();

let corridas = [];

// ➕ Adicionar nova corrida
router.post("/", (req, res) => {
  const novaCorrida = {
    id: Date.now(),
    data: req.body.data,
    cliente: req.body.cliente,
    partida: req.body.partida,
    destino: req.body.destino,
    valor: parseFloat(req.body.valor)
  };
  corridas.push(novaCorrida);
  res.json(novaCorrida);
});

// 📋 Listar corridas
router.get("/", (req, res) => {
  res.json(corridas);
});

// ✏️ Alterar corrida
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = corridas.findIndex(c => c.id === id);
  if (index !== -1) {
    corridas[index] = { ...corridas[index], ...req.body };
    res.json(corridas[index]);
  } else {
    res.status(404).json({ erro: "Corrida não encontrada" });
  }
});

// ❌ Deletar corrida
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  corridas = corridas.filter(c => c.id !== id);
  res.json({ mensagem: "Corrida removida com sucesso" });
});

export default router;
