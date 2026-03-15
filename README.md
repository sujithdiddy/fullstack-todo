# Full-Stack Todo App

A beginner-friendly full-stack app that covers every layer:
Frontend → Backend → Database → Git → Deployment.

---

## Project Structure

```
fullstack-todo/
├── server.js          ← Backend (Express + SQLite)
├── package.json       ← Node dependencies
├── Procfile           ← Tells Railway how to start the app
├── .gitignore         ← Files Git should ignore
└── public/            ← Frontend (served as static files)
    ├── index.html
    ├── style.css
    └── app.js
```

---

## Run Locally

### 1. Install Node.js
Download from https://nodejs.org (LTS version)

### 2. Install dependencies
```bash
npm install
```

### 3. Start the server
```bash
# Production mode
npm start

# Development mode (auto-restarts on file change)
npm run dev
```

### 4. Open the app
Visit http://localhost:3000 in your browser.

---

## How Each Part Works

| Layer | File | What it does |
|---|---|---|
| Frontend | public/index.html + style.css + app.js | The UI the user sees. Calls the API with `fetch()`. |
| Web server | server.js | Express serves the frontend AND the API on one port. |
| API | server.js (`/api/todos`) | 4 routes: list, create, toggle, delete. |
| Database | todos.db (auto-created) | SQLite file — no separate DB server needed. |
| Git | .gitignore | Tracks code changes. Ignore `node_modules` and `todos.db`. |
| Deployment | Procfile + Railway | Push to GitHub → auto-deploys. |

---

## Git Workflow

```bash
# First time
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fullstack-todo.git
git push -u origin main

# Every future change
git add .
git commit -m "describe your change"
git push
```

---

## Deploy to Railway (Free)

1. Push your code to GitHub (steps above).
2. Go to https://railway.app and sign in with GitHub.
3. Click **New Project → Deploy from GitHub repo**.
4. Select `fullstack-todo`.
5. Railway auto-detects Node.js and runs `node server.js`.
6. Click the generated URL — your app is live!

---

## API Reference

| Method | URL | Body | Description |
|---|---|---|---|
| GET | /api/todos | — | Get all todos |
| POST | /api/todos | `{ "text": "..." }` | Create a todo |
| PATCH | /api/todos/:id | — | Toggle done/undone |
| DELETE | /api/todos/:id | — | Delete a todo |

---

## What You Learned

- **Frontend**: HTML structure, CSS styling, Vanilla JS, `fetch()` API calls
- **Backend**: Express routes, middleware (CORS, JSON parsing), REST API design
- **Database**: SQLite via `better-sqlite3`, CREATE TABLE, INSERT, SELECT, UPDATE, DELETE
- **Web server**: Express serves both static files AND API on one port
- **Git**: `init`, `add`, `commit`, `push`, `.gitignore`
- **Deployment**: Railway connects to GitHub and auto-deploys on every push
