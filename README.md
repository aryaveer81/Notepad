# ThinkBoard — Notes App

A full-stack note-taking application built with React, Express, and MongoDB. Create notes, browse your notes, edit them, and delete them through a simple interface.

## Features

- Create, view, update, and delete notes.
- Store notes in MongoDB using Mongoose.
- Display notes with their creation dates.
- Client-side routing with React Router.
- Toast notifications for successful and failed actions.
- API rate limiting: the Notes API allows up to **100 requests per 15 minutes per client IP** by default.
- A global frontend warning when the API responds with **HTTP 429 — Too Many Requests**.

## Tech Stack

**Frontend**
- React 19 and Vite
- React Router
- Axios
- Tailwind CSS and DaisyUI
- React Hot Toast
- Lucide React

**Backend**
- Node.js and Express 5
- MongoDB and Mongoose
- `express-rate-limit`
- CORS and dotenv

## Project Structure

```text
Notepad/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── notesController.js
│   │   ├── middleware/
│   │   │   ├── rateLimitMiddleware.js
│   │   │   └── rateLimitMiddleware.test.js
│   │   ├── models/
│   │   │   └── Note.js
│   │   ├── routes/
│   │   │   └── notesRoutes.js
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
├── .env                 # Create locally; do not commit
├── .gitignore
└── package.json
```

## Prerequisites

- Node.js and npm
- A MongoDB database, either a local MongoDB instance or MongoDB Atlas

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/aryaveer81/Notepad.git
cd Notepad
```

### 2. Install dependencies

Run these commands from the project root:

```bash
npm install --prefix backend
npm install --prefix frontend
```

### 3. Configure environment variables

Create a `.env` file in the **project root** (the same directory as the root `package.json`):

```env
MONGO_URI=your_mongodb_connection_string
PORT=5001
NODE_ENV=development
```

`MONGO_URI` is required. For a local MongoDB instance, it may look like:

```env
MONGO_URI=mongodb://127.0.0.1:27017/thinkboard
```

For MongoDB Atlas, use the connection string provided by your Atlas cluster. Keep credentials private and never commit your `.env` file.

### 4. Run the application locally

Start the backend from the **project root**:

```bash
./backend/node_modules/.bin/nodemon backend/src/server.js
```

In a second terminal, also from the project root, start the frontend:

```bash
npm run dev --prefix frontend
```

Open the frontend at [http://localhost:5173](http://localhost:5173). The Vite development server proxies `/api/notes` requests to the backend at `http://localhost:5001`.

## API Endpoints

All endpoints are prefixed with `/api/notes`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/notes` | Retrieve all notes, newest first |
| `GET` | `/api/notes/:id` | Retrieve one note by ID |
| `POST` | `/api/notes` | Create a note |
| `PUT` | `/api/notes/:id` | Update a note |
| `DELETE` | `/api/notes/:id` | Delete a note |

A note has a `title` and `content`. MongoDB timestamps add `createdAt` and `updatedAt` fields.

## Rate Limiting

The rate limiter is registered in `backend/src/server.js` for the `/api/notes` route prefix. Its configuration lives in `backend/src/middleware/rateLimitMiddleware.js`.

Current defaults:

- **Limit:** 100 requests
- **Window:** 15 minutes
- **Client key:** IP address (the default `express-rate-limit` behaviour)
- **Storage:** in-process memory store (the library default; Redis is not configured)
- **Exceeded response:** HTTP `429` with a JSON error message

The frontend's shared Axios instance detects 429 responses and dispatches an `api-rate-limit` browser event. `RateLimitExceeded.jsx`, mounted globally by `App.jsx`, listens for that event and displays a dismissible warning.

Because the current store is in memory, counters reset when the backend process restarts and are not shared between multiple backend instances. A shared store such as Redis is a better fit if the application is later deployed across multiple instances.

## Tests

The backend rate-limiter test uses a temporary Express server and a deliberately small limit to verify that:

- The first request is allowed.
- A request beyond the configured limit receives HTTP 429.
- Unrelated routes are not affected by the Notes API limiter.

Run the backend tests from the project root:

```bash
npm test --prefix backend
```

## Production Build

The root `build` script installs backend and frontend dependencies and builds the frontend:

```bash
npm run build
```

Set `NODE_ENV=production` in the root `.env` file, then start the server from the project root:

```bash
npm start
```

In production mode, Express serves the built frontend from `frontend/dist` as well as the API. The server uses `PORT` if provided, otherwise it defaults to `5001`.
