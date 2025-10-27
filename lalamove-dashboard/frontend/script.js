const API_URL = "http://localhost:3000/api/corridas";

const form = document.getElementById("formCorrida");
const tabela = document.querySelector("#tabelaCorridas tbody");
const mediaSemanal = document.getElementById("mediaSemanal");

let graficoDia, graficoMes;

// Adicionar nova corrida
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const corrida = {
    data: document.getElementById("data").value,
    cliente: document.getElementById("cliente").value,
    partida: document.getElementById("partida").value,
    destino: document.getElementById("destino").value,
    valor: parseFloat(document.getElementById("valor").value)
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corrida)
  });

  form.reset();
  carregarCorridas();
});

// Carregar corridas
async function carregarCorridas() {
  const res = await fetch(API_URL);
  const corridas = await res.json();

  tabela.innerHTML = corridas.map(c => `
    <tr>
      <td>${new Date(c.data).toLocaleDateString("pt-BR")}</td>
      <td>${c.mes}</td>
      <td>${c.cliente}</td>
      <td><input type="text" value="${c.partida}" data-id="${c._id}" class="partida"></td>
      <td><input type="text" value="${c.destino}" data-id="${c._id}" class="destino"></td>
      <td>R$ ${c.valor.toFixed(2)}</td>
      <td>
        <button onclick="atualizarEnderecos('${c._id}')">💾</button>
        <button onclick="deletarCorrida('${c._id}')">🗑️</button>
      </td>
    </tr>
  `).join("");

  atualizarDashboard();
}

// Atualizar endereço
async function atualizarEnderecos(id) {
  const partida = document.querySelector(`input.partida[data-id='${id}']`).value;
  const destino = document.querySelector(`input.destino[data-id='${id}']`).value;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ partida, destino })
  });

  carregarCorridas();
}

// Deletar corrida
async function deletarCorrida(id) {
  if (confirm("Deseja realmente excluir esta corrida?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    carregarCorridas();
  }
}

// Atualizar dashboard
async function atualizarDashboard() {
  const res = await fetch(`${API_URL}/dashboard`);
  const data = await res.json();

  mediaSemanal.textContent = `R$ ${data.mediaSemanal.toFixed(2)}`;

  atualizarGrafico("graficoDia", "Totais Diários", data.totaisDia, "data");
  atualizarGrafico("graficoMes", "Totais Mensais", data.totaisMes, "mes");
}

function atualizarGrafico(id, label, dataset, campo) {
  const ctx = document.getElementById(id);
  const labels = dataset.map((d) => d[campo]);
  const valores = dataset.map((d) => d.total);

  if (id === "graficoDia" && graficoDia) graficoDia.destroy();
  if (id === "graficoMes" && graficoMes) graficoMes.destroy();

  const grafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label,
          data: valores,
          borderWidth: 1,
        },
      ],
    },
    options: {
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } },
    },
  });

  if (id === "graficoDia") graficoDia = grafico;
  else graficoMes = grafico;
}

carregarCorridas();
