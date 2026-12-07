const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <li className={`task-item${task.completed ? ' is-completed' : ''}`}>
      <label className="task-check-wrap">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
          aria-label={task.completed ? `Mark ${task.title} as active` : `Mark ${task.title} as completed`}
        />
        <span className="custom-checkbox" aria-hidden="true" />
      </label>
      <div className="task-content">
        <span className="task-title">{task.title}</span>
        <span className="task-date">
          Created {new Date(task.createdAt).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </span>
      </div>

      <div className="task-meta">
        <span className={`task-priority priority-${task.priority}`}>
          {task.priority}
        </span>
      </div>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task ${task.title}`}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </li>
  );
};

export default TaskItem;