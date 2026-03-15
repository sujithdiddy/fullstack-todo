// ─────────────────────────────────────────────
//  server.js  —  Backend (Express + JSON file DB)
//  No native modules needed — works on all OS!
// ─────────────────────────────────────────────
const express = require("express");
const cors    = require("cors");
const path    = require("path");
const fs      = require("fs");   // built into Node — no install needed

// ── Database helpers (JSON file acts as our DB) ──
const DB_FILE = path.join(__dirname, "todos.json");

function readDB() {
  if (!fs.existsSync(DB_FILE)) return { todos: [], nextId: 1 };
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// ── Set up Express ────────────────────────────
const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ── API Routes ────────────────────────────────

// GET /api/todos  ->  return all todos (newest first)
app.get("/api/todos", (req, res) => {
  const { todos } = readDB();
  res.json([...todos].reverse());
});

// POST /api/todos  ->  create a new todo
app.post("/api/todos", (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Text is required" });
  }

  const db      = readDB();
  const newTodo = {
    id:         db.nextId++,
    text:       text.trim(),
    done:       false,
    created_at: new Date().toISOString(),
  };
  db.todos.push(newTodo);
  writeDB(db);

  res.status(201).json(newTodo);
});

// PATCH /api/todos/:id  ->  toggle done/undone
app.patch("/api/todos/:id", (req, res) => {
  const id   = parseInt(req.params.id);
  const db   = readDB();
  const todo = db.todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: "Not found" });

  todo.done = !todo.done;
  writeDB(db);
  res.json(todo);
});

// DELETE /api/todos/:id  ->  delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const id    = parseInt(req.params.id);
  const db    = readDB();
  const index = db.todos.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  db.todos.splice(index, 1);
  writeDB(db);
  res.json({ message: "Deleted" });
});

// ── Start the server ──────────────────────────
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});