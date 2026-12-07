import TaskItem from './TaskItem';
const TaskList = ({ tasks, onToggle, onDelete, hasTasks }) => {
  if (tasks.length === 0) {
    return (
      <p className="empty-state">
        {hasTasks ? 'No tasks match this filter.' : 'Add a task to get started.'}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TaskList;