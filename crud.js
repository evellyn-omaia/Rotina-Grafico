import {
  ref,
  push,
  set,
  onValue,
  remove,
  update
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-database.js";

import { db } from "./firebase.js";

// ➕ CREATE
export function criarAluno(data) {
  return set(push(ref(db, "alunos")), data);
}

// 📊 READ
export function ouvirAlunos(cb) {
  onValue(ref(db, "alunos"), snap => cb(snap.val() || {}));
}

// ❌ DELETE
export function deletarAluno(id) {
  return remove(ref(db, "alunos/" + id));
}

// ✏️ UPDATE
export function editarAluno(id, data) {
  return update(ref(db, "alunos/" + id), data);
}