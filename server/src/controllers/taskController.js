import {
  getTasks as getTasksFromData,
  getTaskById as getTaskByIdFromData,
  createTask as createTaskFromData,
  updateTask as updateTaskFromData,
  deleteTask as deleteTaskFromData,
} from '../data/tasks.js';

// GET /api/tasks - Retrieve all tasks (with optional status filter)
export async function getTasks(_req, res) {
  const { status } = _req.query;
  try {
    // Validate status parameter
    if (status && status !== 'active' && status !== 'completed') {
      return res.status(400).json({ message: 'Invalid status value' });
    }
    const tasks = getTasksFromData(status);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// GET /api/tasks/:id - Retrieve one task by ID
export async function getTaskById(req, res) {
  try {
    const task = getTaskByIdFromData(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// POST /api/tasks - Create a new task
export async function createTask(req, res) {
  try {
    const task = createTaskFromData(req.body);
    res.status(201).json(task);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
}

// PATCH /api/tasks/:id - Update an existing task
export async function updateTask(req, res) {
  try {
    const task = updateTaskFromData(req.params.id, req.body);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
}

// DELETE /api/tasks/:id - Delete a task by ID
export async function deleteTask(req, res) {
  try {
    deleteTaskFromData(req.params.id);
    res.status(204).end();
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
}