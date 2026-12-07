import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';

const router = Router();

// GET /api/tasks - Retrieve all tasks (with optional status filter)
router.get('/', getTasks);

// GET /api/tasks/:id - Retrieve one task by ID
router.get('/:id', getTaskById);

// POST /api/tasks - Create a new task
router.post('/', createTask);

// PATCH /api/tasks/:id - Update an existing task
router.patch('/:id', updateTask);

// DELETE /api/tasks/:id - Delete a task by ID
router.delete('/:id', deleteTask);

export default router;