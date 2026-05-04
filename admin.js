import { criarAluno } from "./crud.js";

document.getElementById("salvar").onclick = (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const turma = document.getElementById("turma").value.trim();
  const tempo = document.getElementById("tempo").value.trim();
  const avatar = document.getElementById("avatar").value;

  console.log({ nome, turma, tempo }); // DEBUG

  if (!nome || !turma || !tempo || isNaN(tempo)) {
    return alert("Preencha corretamente todos os campos!");
  }

  criarAluno({
    nome,
    turma,
    tempo: Number(tempo),
    avatar
  });

  alert("Aluno salvo!");
};