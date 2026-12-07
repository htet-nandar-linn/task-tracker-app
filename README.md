# Full-Stack Task Tracker

A modern, professional Task Tracker application built with React, Vite, Node.js, and Express.

## Project Overview

A full-featured task management application that demonstrates junior-to-mid-level full-stack development skills, including:

- REST API design with proper HTTP methods and status codes
- Input validation on both frontend and backend
- React state management with Hooks
- Frontend-backend communication via Fetch API
- CORS configuration
- Task filtering and counter functionality
- Loading and error state handling

## Main Features

### Task Management
- **Create tasks** - Add new tasks with title and priority (Low/Medium/High)
- **View tasks** - Display all tasks with priority visualization and completion status
- **Complete/Reopen tasks** - Toggle completion status via checkbox
- **Delete tasks** - Remove tasks permanently
- **Task filtering** - View All/Active/Completed tasks
- **Remaining counter** - See how many active tasks remain
- **Empty state** - Friendly message when no tasks exist

### API Features
- GET /api/tasks - Retrieve all tasks (with `?status=active|completed` filter)
- GET /api/tasks/:id - Retrieve a single task by ID
- POST /api/tasks - Create a new task
- PATCH /api/tasks/:id - Partially update a task
- DELETE /api/tasks/:id - Delete a task
- Invalid status values return 400 errors
- Nonexistent task returns 404 errors
- Validation errors return 400 with descriptive messages

## Technology Stack

### Frontend
- **React.js** - 19.x
- **Vite** - 8.4.0 (dev server & HMR)
- **React Router** - N/A (single-page application)
- **Fetch API** - For backend communication
- **Plain CSS** - With CSS custom properties (design tokens)

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **In-memory storage** - Task array (data lost on restart)

### Development Tools
- **Oxlint** - Linting
- **Vite Dev Server** - Fast HMR development

## Project Structure

```
task-tracker/
├── server/
│   ├── server.js              # Entry point
│   ├── src/
│   │   ├── app.js             # Express app configuration
│   │   ├── controllers/
│   │   │   └── taskController.js   # Task business logic
│   │   ├── routes/
│   │   │   └── taskRoutes.js       # REST API routes
│   │   └── data/
│   │       └── tasks.js            # In-memory task storage
│   ├── package.json           # Server dependencies
│   └── package-lock.json
│
├── client/
│   ├── src/
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # React entry point
│   │   ├── index.css          # Design tokens + component styles
│   │   └── components/
│   │       ├── TaskForm.jsx           # Add task form
│   │       ├── TaskList.jsx           # Task list display
│   │       ├── TaskItem.jsx           # Individual task display
│   │       └── TaskFilter.jsx         # Filter buttons (All/Active/Completed)
│   │   └── services/
│   │       └── taskService.js         # API communication layer
│   ├── package.json           # Client dependencies
│   ├── vite.config.js         # Vite config
│   └── .oxlintrc.json         # Oxlint configuration
│
├── .gitignore               # Git ignore rules
├── README.md                # This file
└── package.json             # Root package.json (if needed)
```

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher recommended)

## Installation

### 1. Install backend dependencies

```powershell
cd E:\Projects\task-tracker\server
npm install
```

### 2. Install frontend dependencies

```powershell
cd E:\Projects\task-tracker\client
npm install
```

## Configuration

### Environment Variables

Create a `.env` file in the server directory if needed:

```
PORT=3001
```

The backend uses in-memory storage by default. For JSON file persistence, modify `server/src/data/tasks.js`.

## API Endpoint Documentation

### GET /api/tasks

Retrieve all tasks. Optional query parameter:

- `?status=active` — Return incomplete tasks
- `?status=completed` — Return completed tasks

If no status is provided, return all tasks.

**Response:**
- Status 200: JSON array of task objects
- Status 400: Invalid status value

**Example:**

```http
GET /api/tasks?status=active
```

```json
[
  {
    "id": "task-1",
    "title": "Buy milk",
    "completed": false,
    "priority": "medium",
    "createdAt": "2026-12-07T10:00:00.000Z"
  }
]
```

### GET /api/tasks/:id

Retrieve one task by ID.

**Response:**
- Status 200: JSON task object
- Status 404: `{"message": "Task not found"}`

**Example:**

```http
GET /api/tasks/task-1
```

### POST /api/tasks

Create a new task.

**Request body:**

```json
{
  "title": "Learn React",
  "priority": "high"
}
```

**Validation rules:**
- `title` is required, must be a string, cannot be empty or whitespace-only
- `title` must not exceed 100 characters
- `priority` must be `low`, `medium`, or `high`; defaults to `medium` if omitted

**Response:**
- Status 201: Created task object
- Status 400: Validation error with message

**Example:**

```http
POST /api/tasks
Content-Type: application/json

{"title": "Learn React", "priority": "high"}
```

```json
{
  "id": "task-1",
  "title": "Learn React",
  "completed": false,
  "priority": "high",
  "createdAt": "2026-12-07T14:30:00.000Z"
}
```

### PATCH /api/tasks/:id

Update an existing task (partial update supported).

**Request body:** Any combination of `title`, `completed`, `priority`

**Validation rules:**
- `title` must be a non-empty string of at most 100 characters (if provided)
- `completed` must be a boolean (if provided)
- `priority` must be `low`, `medium`, or `high` (if provided)
- Empty update requests are rejected

**Response:**
- Status 200: Updated task object
- Status 404: Task not found
- Status 400: Validation error

**Example:**

```http
PATCH /api/tasks/task-1
Content-Type: application/json

{"completed": true}
```

```json
{
  "id": "task-1",
  "title": "Learn React",
  "completed": true,
  "priority": "high",
  "createdAt": "2026-12-07T14:30:00.000Z"
}
```

### DELETE /api/tasks/:id

Delete a task by ID.

**Response:**
- Status 204: No Content (successful deletion)
- Status 404: Task not found

**Example:**

```http
DELETE /api/tasks/task-1
```

**Response:** No response body for 204.

## Validation Rules

| Field | Rule | Error Status |
|-------|------|-------------|
| `title` | Required, string, non-empty, max 100 chars | 400 |
| `priority` | Must be `low`, `medium`, or `high` | 400 |
| `status` (query) | Must be `active`, `completed`, or omitted | 400 |

## API Error Format

All error responses follow a consistent JSON format:

```json
{
  "message": "Error description"
}
```

## Example API Request and Response

### Create a new task

**Request:**

```http
POST /api/tasks
Content-Type: application/json

{"title": "Buy groceries", "priority": "low"}
```

**Response (201):**

```json
{
  "id": "task-5",
  "title": "Buy groceries",
  "completed": false,
  "priority": "low",
  "createdAt": "2026-12-07T15:00:00.000Z"
}
```

### Update task completion

**Request:**

```http
PATCH /api/tasks/task-5
Content-Type: application/json

{"completed": true}
```

**Response (200):**

```json
{
  "id": "task-5",
  "title": "Buy groceries",
  "completed": true,
  "priority": "low",
  "createdAt": "2026-12-07T15:00:00.000Z"
}
```

### Delete a task

**Request:**

```http
DELETE /api/tasks/task-5
```

**Response (204):** No content

## Assumptions and Trade-offs

- **In-memory storage:** Tasks are stored in a JavaScript array in RAM. Data is lost when the backend restarts. This keeps the application simple for development and testing without requiring a database. For production, replace with a database (MongoDB, PostgreSQL, etc.).
- **Single user:** No authentication or authorization is implemented. All users share the same task data.
- **No persistence across restarts:** Closing and reopening the backend will lose all tasks.
- **Concurrent modifications:** Not handled — if two requests modify the same task simultaneously, the last one wins.

## Known Limitations

- In-memory storage loses data on backend restart
- No user authentication or authorization
- No task editing (title/priority updates only via PATCH)
- No task categories or tags
- No due dates or due date filtering
- No search functionality
- No backend testing suite beyond manual verification

## What Could Be Improved With More Development Time

- **Database persistence:** Replace in-memory storage with MongoDB, PostgreSQL, or MySQL for data durability
- **User accounts:** Add authentication (JWT, sessions) so each user has their own task space
- **Task editing:** Add a dedicated edit task page with form pre-population
- **Due dates:** Add due date fields and filtering by due date
- **Task export/import:** Allow backing up and restoring tasks
- **Dark mode:** Enhanced dark mode support beyond the CSS media query
- **Unit tests:** Jest/Vitest test suite for backend APIs and frontend components
- **Docker containerization:** Package the backend and frontend into Docker containers
- **API documentation:** Generate OpenAPI/Swagger documentation from code annotations
- **Performance:** Pagination for large numbers of tasks
- **Accessibility:** Full ARIA compliance and keyboard navigation testing

## Commands Summary (Windows PowerShell)

```powershell
# Start the backend server
cd E:\Projects\task-tracker\server
npm start        # Production mode
npm run dev      # Development mode with nodemon

# Start the frontend development server
cd E:\Projects\task-tracker\client
npm dev          # Vite dev server (http://localhost:5173)

# Full development (both servers need to be running separately)
```

## Git Commit History

Suggested commit history:

1. `chore: initialize full-stack project structure`
2. `feat: configure Express server`
3. `feat: implement task CRUD API`
4. `feat: add task validation and error handling`
5. `feat: build React task management interface`
6. `feat: implement task filters and counter`
7. `style: improve responsive task tracker UI`
8. `test: verify API and frontend functionality`
9. `docs: add project README`