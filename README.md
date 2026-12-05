# Task Manager

Final project for **Web System Development** (Universidad Loyola).

Task Manager is a full-stack web application where each user can register, log in and manage their own list of tasks. Every task belongs to the user who created it: a user can never see or change the tasks of another user.

## Features

- **Authentication**: register, log in and log out. The backend signs a JWT that expires after one hour.
- **Secure passwords**: at least 8 characters, with an uppercase letter, a lowercase letter and a number. Only the bcrypt hash is stored.
- **Task CRUD**: create, list, view, edit and delete tasks, and mark them as completed or pending.
- **Filters**: show all, pending or completed tasks, with a counter for each.
- **Session kept on reload**: the logged-in user is saved in the browser's local storage. If the token expires or is invalid, the app logs the user out.
- **Validation on both sides**: the forms are checked in the browser, and the API validates every request with Zod.
- **Loading states and error messages** in every view.

## Technology stack

| Part | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, axios, CSS |
| Backend | Node.js, Express, cors, Zod, bcrypt, jsonwebtoken |
| Database | PostgreSQL (`pg` driver with parameterized queries), run with Docker |

## Project structure

```
project/
├── backend/
│   ├── index.js                 # Express app: middlewares + routers
│   ├── db/
│   │   ├── pool.js              # PostgreSQL connection pool
│   │   └── populatedb.js        # Initialization script (tables + demo data)
│   ├── schemas/                 # Zod validation schemas (userSchema, taskSchema)
│   ├── models/                  # SQL queries (userModel, taskModel)
│   ├── controllers/             # Request handlers (userController, taskController)
│   ├── routes/                  # Routers (/api/users, /api/tasks)
│   └── middlewares/             # auth, request logger, unknown endpoint, error handler
└── frontend/
    ├── index.html
    └── src/
        ├── main.jsx             # Router + UserProvider
        ├── Routes.jsx           # Client-side routes
        ├── index.css            # Styles
        ├── context/UserContext.jsx
        ├── services/            # axios calls (login, users, tasks)
        ├── components/          # Header, Layout, Dashboard, TaskForm, TaskItem, Togglable...
        └── pages/               # Home, Register, TaskDetail, About, NotFound
```

## Local setup

### Requirements

- Node.js 22 or newer (the scripts use `node --env-file`)
- Docker, to run PostgreSQL

### 1. Database

```bash
docker run --name taskdb -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=taskmanager -p 5432:5432 -d postgres
```

This creates a PostgreSQL container with a database called `taskmanager`. To start it again later: `docker start taskdb`.

### 2. Backend

```bash
cd project/backend
cp .env.example .env        # then fill in the values (see below)
npm install
npm run seed                # creates the tables and the demo data
npm run dev                 # http://localhost:3001
```

> `npm run seed` **deletes and recreates** the `users` and `tasks` tables.

### 3. Frontend

In another terminal:

```bash
cd project/frontend
npm install
npm run dev                 # http://localhost:5173
```

### Demo user

After running `npm run seed` you can log in with:

- **Username:** `lucia_caminos`
- **Password:** `Sevilla2026`

You can also create a new account on the **Register** page.

## Environment variables

### Backend (`backend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Port of the API | `3001` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USER` | PostgreSQL user | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | `postgres` |
| `DB_NAME` | Database name | `taskmanager` |
| `SECRET` | Secret used to sign the JWT. Use a long random string. | `a-long-random-string` |
| `FRONTEND_URL` | Origin allowed by CORS | `http://localhost:5173` |

The `.env` file is not committed (see `.gitignore`). Copy `.env.example` and fill in your own values.

### Frontend (Vite)

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL of the API |

The development and production configurations are kept separate:

- `.env.development` is committed and points to the local API (`http://localhost:3001/api`). `npm run dev` uses it.
- `.env.production` is used by `npm run build`. Create it from `.env.production.example` with the URL of the deployed API. It is not committed.

## Database schema

Two related tables: each user has many tasks (one-to-many).

```mermaid
erDiagram
    users ||--o{ tasks : "creates"
    users {
        integer id PK
        varchar username UK "NOT NULL"
        varchar password "bcrypt hash, NOT NULL"
        timestamp created_at
    }
    tasks {
        integer id PK
        varchar title "NOT NULL"
        text description "NOT NULL, default ''"
        boolean completed "NOT NULL, default false"
        timestamp created_at
        integer user_id FK "NOT NULL"
    }
```

- `tasks.user_id` references `users.id` with `ON DELETE CASCADE`: deleting a user deletes their tasks.
- `users.username` is `UNIQUE`.
- The tables are created by `backend/db/populatedb.js`.
- Every query uses parameters (`$1`, `$2`...) to prevent SQL injection.

## API documentation

Base URL: `http://localhost:3001/api`

All responses are JSON. Errors always have the form `{ "error": "message" }`.

### Authentication

| Method | Endpoint | Body | Success | Errors |
| --- | --- | --- | --- | --- |
| POST | `/users` | `{ username, password }` | `201` + `{ id, username, created_at }` | `400` invalid body, `409` username taken |
| POST | `/users/login` | `{ username, password }` | `200` + `{ token, username }` | `401` wrong username or password |

### Tasks

Every task endpoint requires the header `Authorization: Bearer <token>`. Without a valid token the API answers `401` with `{ "error": "token missing" }` or `{ "error": "token invalid" }`.

| Method | Endpoint | Body | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/tasks` | – | `200` + array of the user's tasks | `401` |
| GET | `/tasks/:id` | – | `200` + task | `400` malformatted id, `404` not found, `401` |
| POST | `/tasks` | `{ title, description?, completed? }` | `201` + created task | `400` invalid body, `401` |
| PUT | `/tasks/:id` | `{ title, description?, completed? }` | `200` + updated task | `400`, `404`, `401` |
| DELETE | `/tasks/:id` | – | `204` (no content) | `400`, `404`, `401` |

A task has this shape:

```json
{
  "id": 1,
  "title": "Review decision trees notebook",
  "description": "Go over the Machine Learning challenges before the exam",
  "completed": false,
  "created_at": "2026-12-04T10:27:19.816Z",
  "user_id": 1
}
```

Validation rules:

- `username`: at least 3 characters.
- `password`: at least 8 characters, with an uppercase letter, a lowercase letter and a number.
- `title`: required, at most 255 characters.

A task that belongs to another user answers `404`, as if it did not exist.

Other errors:

- A body that is not valid JSON answers `400` with `{ "error": "malformatted JSON" }`.
- An endpoint that does not exist answers `404` with `{ "error": "unknown endpoint" }`.

### Examples with curl

```bash
# Register
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"bob","password":"Password123"}'

# Log in
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username":"bob","password":"Password123"}'

# Create a task (replace <token> with the token returned by the login)
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"title":"Buy milk","description":"2 litres"}'

# List my tasks
curl http://localhost:3001/api/tasks -H "Authorization: Bearer <token>"
```

## Frontend routes

| Route | Page |
| --- | --- |
| `/` | Login form if nobody is logged in, otherwise the task dashboard |
| `/register` | Create an account |
| `/tasks/:id` | Task detail and edit form (only for logged-in users) |
| `/about` | Information about the project |
| any other | 404 page |

## Security notes

- Passwords are hashed with bcrypt and never returned by the API.
- The request logger hides passwords (`password: '***'`).
- CORS only allows the origin set in `FRONTEND_URL`.
- `jwt.verify` only accepts the `HS256` algorithm, so unsigned tokens (`alg: "none"`) are rejected.
- The error handler never sends stack traces or internal paths to the client.
