import { ref, set, remove } from "firebase/database";
import { database } from "./firebase";

function SalvarAluno(){
  const nome = document.getElementById("input-nome").value;
  const turma = document.getElementById("input-turma").value;
  const fotoInput = document.getElementById("input-foto");

  const foto = fotoInput.files[0];

  if (!nome || !turma || !foto) return;

  const reader = new FileReader();

  reader.onload = function () {
    const aluno = {
      nome,
      turma,
      foto: reader.result
    };

    console.log(aluno);
  };

  reader.readAsDataURL(foto);
}

function carregarAlunos(alunos) {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  alunos.forEach((aluno) => {
    const item = document.createElement("div");

    item.innerHTML = `
      <p><strong>Nome:</strong> ${aluno.nome}</p>
      <p><strong>Turma:</strong> ${aluno.turma}</p>
      <img src="${aluno.foto}" width="100" />
      <hr>
    `;

    lista.appendChild(item);
  });
}

carregarAlunos(alunos);