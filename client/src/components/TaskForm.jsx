import { useState } from 'react';
import { createTask } from '../services/taskService';

const TaskForm = ({ onTaskCreate }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim().length === 0) {
      setError('Title is required');
      return;
    }

    if (title.trim().length > 100) {
      setError('Title must not exceed 100 characters');
      return;
    }

    setError('');

    try {
      const newTask = await createTask({ title: title.trim(), priority });
      onTaskCreate(newTask);
      setTitle('');
      setPriority('medium');
    } catch (err) {
      if (err.status === 400) {
        setError(err.message || 'Failed to create task');
      } else {
        setError('Failed to create task. Please try again.');
      }
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-title" className="form-label">
          Task title
        </label>
        <input
          type="text"
          id="task-title"
          value={title}
          onChange={(e) => {
            const value = e.target.value;
            setTitle(value);
            setError(value.length > 0 && !value.trim() ? 'Title is required' : '');
          }}
          maxLength={100}
          placeholder="e.g. Prepare project proposal"
          className="form-input"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-title-error' : 'task-title-help'}
        />
        {error ? (
          <p className="field-error" id="task-title-error" role="alert">{error}</p>
        ) : (
          <p className="field-help" id="task-title-help">Keep it short and actionable.</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="task-priority" className="form-label">Priority</label>
        <select
          id="task-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="form-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button type="submit" className="add-btn" disabled={!title.trim()}>
        <span aria-hidden="true">+</span>
        Add task
      </button>
    </form>
  );
};

export default TaskForm;