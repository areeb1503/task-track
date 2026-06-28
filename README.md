# TaskFlow — MERN Stack Task Tracker

A full-stack task management application built with MongoDB, Express.js, React.js, and Node.js.

---

## Features

### Core (Mandatory)
- **Full CRUD** — Create, read, update, delete tasks
- **Form Validation** — Client-side (React) + server-side (express-validator + Mongoose)
- **REST API** — Clean RESTful endpoints with proper HTTP methods and status codes
- **MongoDB** — Mongoose ODM with schema validation and indexing
- **Responsive UI** — Mobile-first design, works on all screen sizes
- **Dynamic updates** — No page refreshes; state managed via React Context + useReducer

### Bonus Features
- **Filtering** — By status and priority
- **Sorting** — By date, priority, title, due date
- **Search** — Debounced full-text search across title and description
- **Stats Dashboard** — Live counts by status and priority (MongoDB aggregation)
- **Priority indicators** — Color-coded left border on cards
- **Overdue detection** — Highlights tasks past their due date
- **Tags** — Add comma-separated tags to any task
- **Status toggle** — Click the circle on a card to cycle status
- **Toast notifications** — Feedback on every action
- **Skeleton loading** — Smooth loading states
- **Environment variables** — All config in `.env` files
- **Reusable components** — Badge, TaskCard, TaskModal, StatsBar, Toolbar, TaskList

---

## Project Structure

```
task-tracker/
├── backend/
│   ├── controllers/
│   │   └── taskController.js    # Business logic
│   ├── middleware/
│   │   └── errorHandler.js      # Global error handling
│   ├── models/
│   │   └── Task.js              # Mongoose schema
│   ├── routes/
│   │   └── tasks.js             # Routes + validation
│   ├── .env.example
│   ├── package.json
│   └── server.js                # Express entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Badge.js         # StatusBadge, PriorityBadge
│   │   │   ├── StatsBar.js      # Dashboard summary
│   │   │   ├── TaskCard.js      # Single task card
│   │   │   ├── TaskList.js      # Grid + empty states
│   │   │   ├── TaskModal.js     # Create/edit form
│   │   │   └── Toolbar.js       # Search + filters
│   │   ├── context/
│   │   │   └── TaskContext.js   # Global state (useReducer)
│   │   ├── hooks/
│   │   │   └── useDebounce.js   # Search debounce
│   │   ├── utils/
│   │   │   └── api.js           # Axios instance + taskService
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
│
├── .gitignore
├── package.json                 # Root scripts
├── render.yaml                  # Backend deploy config
└── README.md
```

---

## API Endpoints

| Method | Endpoint                  | Description            |
|--------|---------------------------|------------------------|
| GET    | `/api/health`             | Health check           |
| GET    | `/api/tasks`              | List tasks (filter/sort/search/paginate) |
| GET    | `/api/tasks/stats`        | Dashboard aggregations |
| GET    | `/api/tasks/:id`          | Get single task        |
| POST   | `/api/tasks`              | Create task            |
| PUT    | `/api/tasks/:id`          | Full update            |
| PATCH  | `/api/tasks/:id/status`   | Quick status update    |
| DELETE | `/api/tasks/:id`          | Delete task            |

### Query Parameters for GET /api/tasks
- `status` — `todo` | `in-progress` | `completed`
- `priority` — `low` | `medium` | `high`
- `sort` — e.g. `-createdAt`, `title`, `dueDate`, `-priority`
- `search` — search in title and description
- `page` — page number (default: 1)
- `limit` — results per page (default: 20)

---

## Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd task-tracker
```

### 2. Backend setup
```bash
cd backend
cp .env.example .env
# Edit .env — paste your MongoDB URI
npm install
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
cp .env.example .env
# .env already points to http://localhost:5000/api
npm install
npm start
```

App opens at **http://localhost:3000**

### One-command install (from root)
```bash
npm install         # installs concurrently
npm run install-all # installs both backend and frontend deps
npm run dev         # runs both concurrently
```

---

## Deployment

### Backend → Render (free)
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Settings:
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
5. Add environment variables:
   - `MONGODB_URI` — your Atlas connection string
   - `FRONTEND_URL` — your Vercel frontend URL (after step below)
   - `NODE_ENV` — `production`
6. Deploy → copy the service URL

### Frontend → Vercel (free)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Settings:
   - Root directory: `frontend`
   - Framework: Create React App
4. Add environment variable:
   - `REACT_APP_API_URL` — your Render backend URL + `/api`
     (e.g. `https://taskflow-api.onrender.com/api`)
5. Deploy

### MongoDB Atlas (free)
1. [mongodb.com/atlas](https://www.mongodb.com/atlas) → Create free cluster
2. Create a database user
3. Whitelist `0.0.0.0/0` (all IPs) for Render
4. Get connection string → paste into Render env vars

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Context API, Axios        |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB Atlas, Mongoose             |
| Validation| express-validator (server) + custom (client) |
| Notifications | react-hot-toast               |
| Deploy BE | Render                              |
| Deploy FE | Vercel                              |
