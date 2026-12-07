// In-memory task storage
// In production, this would be replaced with a database.
// Data is lost when the backend restarts with this approach.

let tasks = [];
let taskIdCounter = 1;

// Generate a unique task ID
function generateId() {
  const id = `task-${taskIdCounter++}`;
  return id;
}

// Get all tasks (optionally filtered by status)
function getTasks(status) {
  let result = [...tasks];

  if (status === 'active') {
    result = result.filter(task => !task.completed);
  } else if (status === 'completed') {
    result = result.filter(task => task.completed);
  }

  return result;
}

// Get a single task by ID
function getTaskById(id) {
  return tasks.find(task => task.id === id);
}

// Create a new task
function createTask({ title, priority } = {}) {
  // Validate title
  if (typeof title !== 'string' || title.trim() === '' || title.length > 100) {
    const error = new Error('Invalid title');
    error.status = 400;
    throw error;
  }

  // Validate priority - default to medium if omitted, reject invalid values
  const validPriorities = ['low', 'medium', 'high'];
  let taskPriority;
  if (priority === undefined) {
    taskPriority = 'medium';
  } else if (!validPriorities.includes(priority)) {
    const error = new Error('Invalid priority');
    error.status = 400;
    throw error;
  } else {
    taskPriority = priority;
  }

  const newTask = {
    id: generateId(),
    title: title.trim(),
    completed: false,
    priority: taskPriority,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  return newTask;
}

// Update an existing task (partial update)
function updateTask(id, updates) {
  const task = getTaskById(id);
  if (!task) {
    const error = new Error('Task not found');
    error.status = 404;
    throw error;
  }

  if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
    const error = new Error('Invalid update');
    error.status = 400;
    throw error;
  }

  const allowedFields = ['title', 'completed', 'priority'];
  const updateFields = Object.keys(updates).filter((field) => allowedFields.includes(field));
  if (updateFields.length === 0) {
    const error = new Error('At least one valid field is required');
    error.status = 400;
    throw error;
  }

  // Validate and apply updates
  if (updates.title !== undefined) {
    if (typeof updates.title !== 'string' || updates.title.trim() === '' || updates.title.length > 100) {
      const error = new Error('Invalid title');
      error.status = 400;
      throw error;
    }
    task.title = updates.title.trim();
  }

  if (updates.completed !== undefined) {
    if (typeof updates.completed !== 'boolean') {
      const error = new Error('Invalid completed status');
      error.status = 400;
      throw error;
    }
    task.completed = updates.completed;
  }

  if (updates.priority !== undefined) {
    const validPriorities = ['low', 'medium', 'high'];
    if (!validPriorities.includes(updates.priority)) {
      const error = new Error('Invalid priority');
      error.status = 400;
      throw error;
    }
    task.priority = updates.priority;
  }

  // Check if there was actually any update (empty update rejection)
  // Note: We allow partial updates, so even updating one field is valid

  return task;
}

// Delete a task by ID
function deleteTask(id) {
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) {
    const error = new Error('Task not found');
    error.status = 404;
    throw error;
  }

  const deleted = tasks.splice(index, 1)[0];
  return deleted;
}

export { getTasks, getTaskById, createTask, updateTask, deleteTask };