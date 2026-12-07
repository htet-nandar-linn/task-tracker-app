const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

async function parseResponse(response, fallbackMessage) {
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(data?.message || fallbackMessage);
    error.status = response.status;
    throw error;
  }

  return data;
}

export async function fetchTasks() {
  const response = await fetch(API_BASE_URL);
  return parseResponse(response, 'Failed to fetch tasks');
}

export async function fetchTasksByStatus(status) {
  const response = await fetch(`${API_BASE_URL}?status=${status}`);
  return parseResponse(response, 'Failed to fetch tasks');
}

export async function createTask(taskData) {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });

  return parseResponse(response, 'Failed to create task');
}

export async function updateTask(id, updates) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

  return parseResponse(response, 'Failed to update task');
}

export async function deleteTask(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  await parseResponse(response, 'Failed to delete task');
}