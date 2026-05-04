import { loginAdmin, observarAuth } from "./firebase.js";
import { criarAluno, ouvirAlunos, deletarAluno } from "./crud.js";

// ---------------- LOGIN ----------------
let bloqueio = false;

document.getElementById("loginBtn").onclick = async () => {
  if (bloqueio) return;
  bloqueio = true;

  try {
    await loginAdmin();
  } catch (e) {
    console.error(e);
  }

  bloqueio = false;
};

// ---------------- AUTH ----------------
let isAdmin = false;

observarAuth((user) => {
  isAdmin = !!user;

  const form = document.getElementById("formCard");
  form.classList.toggle("locked", !user);
});

// ---------------- GRAFICO ----------------
const ctx = document.getElementById("grafico");

const chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: [],
    datasets: [{
      label: "Tempo (menor = melhor)",
      data: [],
      backgroundColor: []
    }]
  },
  options: {
    indexAxis: "y",
    animation: {
      duration: 800,
      easing: "easeOutQuart"
    },
    plugins: {
      legend: { display: false }
    }
  }
});

// 🏆 medalhas
function medalha(i) {
  if (i === 0) return "🥇 ";
  if (i === 1) return "🥈 ";
  if (i === 2) return "🥉 ";
  return "";
}

// ---------------- RENDER CARDS ----------------
function renderCards(lista) {
  const container = document.getElementById("listaAlunos");
  container.innerHTML = "";

  lista.forEach((a) => {

    const card = document.createElement("div");
    card.className = "aluno-card";

    card.innerHTML = `
      <div class="aluno-info">
        <strong>${a.avatar || ""} ${a.nome}</strong>
        <small>Turma: ${a.turma}</small>
        <small>Tempo: ${a.tempo} min</small>
      </div>

      <div class="aluno-actions">
        ${isAdmin ? `
          <button class="edit" onclick="editarAluno('${a.id}')">Editar</button>
          <button class="delete" onclick="removerAluno('${a.id}')">Deletar</button>
        ` : ""}
      </div>
    `;

    container.appendChild(card);
  });
}

// ---------------- CARREGAR DADOS (ÚNICO) ----------------
function carregarTudo() {

  ouvirAlunos((data) => {

    let lista = Object.entries(data).map(([id, value]) => ({
      id,
      ...value
    }));

    // ordena menor tempo primeiro
    lista.sort((a, b) => a.tempo - b.tempo);

    // ---------------- GRAFICO ----------------
    chart.data.labels = lista.map((a, i) =>
      medalha(i) + a.nome + " " + (a.avatar || "")
    );

    chart.data.datasets[0].data = lista.map(a => a.tempo);

    chart.data.datasets[0].backgroundColor = lista.map((_, i) =>
      i === 0 ? "#22c55e" :
      i === 1 ? "#60a5fa" :
      i === 2 ? "#fbbf24" :
      "#3b82f6"
    );

    chart.update();

    // ---------------- CARDS ----------------
    renderCards(lista);
  });
}

carregarTudo();

// ---------------- DELETE ----------------
window.removerAluno = (id) => {
  deletarAluno(id);
};

// ---------------- EDIT ----------------
window.editarAluno = (id) => {
  alert("Edite no formulário e salve.\nID: " + id);
  document.getElementById("editId").value = id;
};