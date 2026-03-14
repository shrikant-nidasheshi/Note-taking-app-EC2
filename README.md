# 📝 NoteVault — MERN Note Taking App

A full-stack CRUD note taking application built with **MongoDB**, **Express**, **React**, and **Node.js**.

---

## 📁 Folder Structure

```
notes-app/
│
├── backend/                        # Express + Node.js API
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── middleware/
│   │   └── errorHandler.js         # Global error handler
│   ├── models/
│   │   └── Note.js                 # Mongoose Note schema
│   ├── routes/
│   │   └── notes.js                # CRUD API routes
│   ├── .env.example                # Environment variables template
│   ├── package.json
│   └── server.js                   # Express app entry point
│
├── frontend/                       # React app
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx          # App header
│   │   │   ├── NoteCard.jsx        # Individual note card
│   │   │   ├── NoteForm.jsx        # Create/Edit modal form
│   │   │   └── SearchBar.jsx       # Search + filter bar
│   │   ├── context/
│   │   │   └── NotesContext.jsx    # Global state (useReducer)
│   │   ├── hooks/
│   │   │   └── useDebounce.js      # Debounce hook for search
│   │   ├── pages/
│   │   │   └── Home.jsx            # Main page
│   │   ├── services/
│   │   │   └── api.js              # Axios API service layer
│   │   ├── App.js
│   │   ├── index.js
│   │   └── styles.css              # Global styles
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm or yarn

---

### 1. Clone & Setup Backend

```bash
cd notes-app/backend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/notesapp
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

Start the backend:
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Backend runs at: `http://localhost:5000`

---

### 2. Setup Frontend

```bash
cd notes-app/frontend

# Install dependencies
npm install

# Start the React app
npm start
```

Frontend runs at: `http://localhost:3000`

> The `"proxy": "http://localhost:5000"` in `package.json` forwards API calls automatically.

---

## 🔌 API Endpoints

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/notes`          | Get all notes        |
| GET    | `/api/notes/:id`      | Get a single note    |
| POST   | `/api/notes`          | Create a note        |
| PUT    | `/api/notes/:id`      | Update a note        |
| PATCH  | `/api/notes/:id/pin`  | Toggle pin           |
| DELETE | `/api/notes/:id`      | Delete a note        |
| DELETE | `/api/notes`          | Delete all notes     |
| GET    | `/api/health`         | Health check         |

### Query Parameters (GET /api/notes)
| Param      | Type    | Example                   |
|------------|---------|---------------------------|
| `search`   | string  | `?search=meeting`         |
| `category` | string  | `?category=work`          |
| `isPinned` | boolean | `?isPinned=true`          |
| `page`     | number  | `?page=2`                 |
| `limit`    | number  | `?limit=10`               |

### Note Schema
```json
{
  "title": "string (required, max 100)",
  "content": "string (required)",
  "category": "personal | work | ideas | todo | other",
  "isPinned": "boolean",
  "tags": ["string"],
  "color": "string"
}
```

---

## ✨ Features

- ✅ Full CRUD — Create, Read, Update, Delete notes
- 📌 Pin important notes to the top
- 🏷️ Tag notes and filter by category
- 🔍 Live search with debounce
- 📄 Pagination support
- 🌙 Dark theme UI
- 📱 Fully responsive design
- ⚡ Toast notifications
- 🛡️ Input validation (client + server)
- 🗂️ Global state with React Context + useReducer

---

## 🛠️ Tech Stack

| Layer     | Technology                 |
|-----------|----------------------------|
| Frontend  | React 18, Context API      |
| Styling   | CSS3 (custom, no framework)|
| HTTP      | Axios                      |
| Backend   | Node.js, Express           |
| Database  | MongoDB, Mongoose          |
| Validation| express-validator          |
| Dev Tools | nodemon                    |
