# ✅ TaskTracker — Full-Stack MERN Task Management App

A complete task management application built with **MongoDB, Express.js, React.js, and Node.js (MERN stack)** as part of the CollEdge Connect Full Stack Developer Internship technical assignment.

---

## 🚀 Live Demo

| | |
|---|---|
| **Frontend** | _add your deployed frontend URL here_ |
| **Backend API** | _add your deployed backend URL here_ |
| **GitHub Repo** | _add your GitHub repo URL here_ |

---

## ✨ Features

### Mandatory Features (all implemented)
- ✅ **Full CRUD** — Create, Read, Update, Delete tasks
- ✅ **Form validation** — both client-side (instant feedback) and server-side (Mongoose schema validation)
- ✅ **REST API** — 8 well-structured endpoints following REST conventions
- ✅ **MongoDB integration** — via Mongoose ODM with schema validation and indexing
- ✅ **Responsive UI** — works on desktop, tablet, and mobile
- ✅ **Dynamic updates without page refresh** — all interactions are async (fetch/axios + React state)
- ✅ **Deployed on public URLs** — see Live Demo section above

### Bonus Features (implemented)
- ✅ **Filtering** — by status (To Do / In Progress / Completed) and priority (Low / Medium / High)
- ✅ **Sorting** — by newest, due date, priority, or title
- ✅ **Search** — real-time search across task title and description
- ✅ **Notifications** — toast notifications for every create/update/delete action
- ✅ **Reusable components** — TaskCard, TaskForm, Modal, FilterBar, StatsBar, Toast all built as independent, reusable React components
- ✅ **Environment variables** — `.env` used for MongoDB URI and API base URL (never hardcoded)
- ✅ **Live statistics dashboard** — total tasks, breakdown by status/priority, and a completion-rate progress ring
- ✅ **Overdue task detection** — tasks past their due date are visually flagged
- ✅ **Tag system** — tasks can be tagged and filtered by custom labels
- ✅ **Quick status toggle** — one-click cycle through To Do → In Progress → Completed
- ✅ **Bulk clear completed** — remove all completed tasks in one action

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js 18, Axios, custom CSS (no UI framework) |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (cloud) via Mongoose ODM |
| State Management | React Hooks (`useState`, `useEffect`, custom `useTasks` hook) |
| Styling | Custom CSS with CSS variables (dark theme) |
| Validation | Mongoose schema validators (backend) + custom validation logic (frontend) |

---

## 📁 Project Structure

```
task-tracker/
├── backend/
│   ├── models/
│   │   └── Task.js              # Mongoose schema with validation
│   ├── routes/
│   │   └── tasks.js             # All REST API routes (CRUD + stats)
│   ├── server.js                # Express app entry point
│   ├── .env.example             # Environment variable template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── api/
        │   └── tasks.js          # Axios API client functions
        ├── components/
        │   ├── TaskForm.js       # Create/edit form with validation
        │   ├── TaskCard.js       # Individual task display card
        │   ├── FilterBar.js      # Search, filter, sort controls
        │   ├── StatsBar.js       # Live statistics with completion ring
        │   ├── Modal.js          # Reusable modal wrapper
        │   └── Toast.js          # Toast notification system
        ├── hooks/
        │   └── useTasks.js       # Custom hook for all task state + API calls
        ├── styles/
        │   └── app.css           # All application styles
        ├── App.js                # Main app component
        └── index.js              # React entry point
```

---

## ⚙️ Setup & Run Locally

### Prerequisites
- Node.js v16 or higher
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account (or local MongoDB)

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd task-tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder (copy from `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
NODE_ENV=development
```

> **Getting a MongoDB URI:** Sign up at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas) → Create a free cluster → Database Access → add a user → Network Access → allow access from anywhere (`0.0.0.0/0`) → Connect → "Connect your application" → copy the connection string.

Start the backend:
```bash
npm run dev
```
Backend will run on **http://localhost:5000**

### 3. Frontend Setup
Open a **new terminal**:
```bash
cd frontend
npm install
npm start
```
Frontend will run on **http://localhost:3000** and automatically proxy API requests to the backend (configured via the `proxy` field in `package.json`).

> **Note:** If `npm start` throws an `allowedHosts` / webpack-dev-server error on your machine, run `set HOST=localhost` (Windows CMD) or `export HOST=localhost` (Mac/Linux) before `npm start`, or simply update `react-scripts` to the latest patch version.

### 4. Open the app
Visit **http://localhost:3000** in your browser. You should see the TaskTracker dashboard, ready to use.

---

## 📡 REST API Reference

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Get all tasks (supports `?status=`, `?priority=`, `?search=`, `?sortBy=`, `?order=`) |
| `GET` | `/stats` | Get task statistics (counts by status/priority, completion rate) |
| `GET` | `/:id` | Get a single task by ID |
| `POST` | `/` | Create a new task |
| `PUT` | `/:id` | Update an existing task |
| `PATCH` | `/:id/status` | Quick status update only |
| `DELETE` | `/:id` | Delete a single task |
| `DELETE` | `/` | Delete all completed tasks |

### Example: Create a task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Build MERN Task Tracker",
    "description": "Complete the technical assignment",
    "priority": "high",
    "status": "in-progress",
    "dueDate": "2026-06-28",
    "tags": ["assignment", "urgent"]
  }'
```

### Example response
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "667a1b2c3d4e5f6789012345",
    "title": "Build MERN Task Tracker",
    "description": "Complete the technical assignment",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2026-06-28T00:00:00.000Z",
    "tags": ["assignment", "urgent"],
    "createdAt": "2026-06-26T10:30:00.000Z",
    "updatedAt": "2026-06-26T10:30:00.000Z"
  }
}
```

---

## 🧠 Key Design Decisions

- **Mongoose schema validation** enforces title length (3–100 chars), description length (max 500), and enum constraints on `status`/`priority` — invalid data never reaches the database.
- **Custom `useTasks` hook** centralises all data-fetching logic, keeping `App.js` focused purely on UI composition and event wiring.
- **Optimistic-feeling UX**: every mutation (create/update/delete/status-toggle) immediately re-fetches the task list and stats, so the UI always reflects the database state without manual cache management.
- **Separation of concerns**: API calls live in `api/tasks.js`, state logic in `hooks/useTasks.js`, and presentation in `components/` — each piece is independently testable and reusable.
- **Server returns consistent response shapes** (`{ success, message, data }`) across all endpoints, making frontend error handling predictable.

---

## 🚀 Deployment Notes

- **Backend**: Deployed on [Render](https://render.com) / [Railway](https://railway.app) (free tier) — set `MONGODB_URI` as an environment variable in the deployment dashboard.
- **Frontend**: Deployed on [Vercel](https://vercel.com) / [Netlify](https://netlify.com) — set `REACT_APP_API_URL` to point to the deployed backend's `/api/tasks` endpoint.

---

## 👤 Author

**Aklesh Soni**
Final-year B.Tech Computer Science student, GH Raisoni University

- GitHub: [github.com/akleshsoni](https://github.com/akleshsoni)
- LinkedIn: [linkedin.com/in/akleshsoni](https://linkedin.com/in/akleshsoni)
- Email: akleshsoni37@gmail.com

---

*Built for the CollEdge Connect Full Stack Developer Internship technical assignment.*
