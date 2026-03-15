// ─────────────────────────────────────────────
//  app.js  —  Frontend (Vanilla JS)
//  Talks to the backend API via fetch()
// ─────────────────────────────────────────────

const API = "/api/todos";   // same origin as the page — no CORS issue in prod

const list      = document.getElementById("todo-list");
const input     = document.getElementById("todo-input");
const addBtn    = document.getElementById("add-btn");
const emptyMsg  = document.getElementById("empty-msg");

// ── Helpers ───────────────────────────────────

function showEmpty(todos) {
  emptyMsg.style.display = todos.length === 0 ? "block" : "none";
}

function createTodoEl(todo) {
  const li = document.createElement("li");
  li.className = `todo-item${todo.done ? " done" : ""}`;
  li.dataset.id = todo.id;

  li.innerHTML = `
    <input type="checkbox" ${todo.done ? "checked" : ""} />
    <span class="todo-text">${escapeHtml(todo.text)}</span>
    <button class="delete-btn" title="Delete">&#x2715;</button>
  `;

  // Toggle done
  li.querySelector("input").addEventListener("change", () => toggleTodo(todo.id, li));

  // Delete
  li.querySelector(".delete-btn").addEventListener("click", () => deleteTodo(todo.id, li));

  return li;
}

function escapeHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

// ── API calls ─────────────────────────────────

async function loadTodos() {
  const res   = await fetch(API);
  const todos = await res.json();
  list.innerHTML = "";
  todos.forEach(t => list.appendChild(createTodoEl(t)));
  showEmpty(todos);
}

async function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  const res  = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  const todo = await res.json();
  list.prepend(createTodoEl(todo));
  input.value = "";
  showEmpty([todo]);   // at least one item now
}

async function toggleTodo(id, li) {
  const res  = await fetch(`${API}/${id}`, { method: "PATCH" });
  const todo = await res.json();
  li.classList.toggle("done", !!todo.done);
}

async function deleteTodo(id, li) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  li.remove();
  showEmpty(list.querySelectorAll(".todo-item"));
}

// ── Event listeners ───────────────────────────

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTodo();
});

// ── Boot ──────────────────────────────────────
loadTodos();
