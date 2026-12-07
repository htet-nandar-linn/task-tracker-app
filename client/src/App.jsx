import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilter from './components/TaskFilter';
import { fetchTasks, updateTask, deleteTask } from './services/taskService';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks()
      .then(setTasks)
      .catch((err) => setError(err.message || 'Failed to load tasks'))
      .finally(() => setLoading(false));
  }, []);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handleTaskCreate = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
    setError('');
  };

  const handleTaskToggle = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const updated = { completed: !task.completed };

    try {
      const savedTask = await updateTask(id, updated);
      setTasks((prev) => prev.map((t) => (t.id === id ? savedTask : t)));
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to update task');
    }
  };

  const handleTaskDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to delete task');
    }
  };

  if (loading) {
    return (
      <main className="loading-screen" aria-live="polite">
        <span className="loading-spinner" aria-hidden="true" />
        <p>Loading your tasks...</p>
      </main>
    );
  }

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;
  const filteredTasks = filter === 'active'
    ? tasks.filter((task) => !task.completed)
    : filter === 'completed'
      ? tasks.filter((task) => task.completed)
      : tasks;

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Taskflow home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 2.8a9.2 9.2 0 1 0 9.2 9.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span>Taskflow</span>
        </a>
        <div className="topbar-label">PERSONAL WORKSPACE</div>
      </header>

      <main className="dashboard">
        <section className="page-heading" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">YOUR OVERVIEW</p>
            <h1 id="page-title">My tasks</h1>
            <p className="page-subtitle">A little progress each day adds up to big results.</p>
          </div>
          <div className="date-chip">
            <span className="date-chip-dot" />
            {activeCount} task{activeCount === 1 ? '' : 's'} in progress
          </div>
        </section>

        <section className="stats-grid" aria-label="Task statistics">
          <article className="stat-card">
            <div className="stat-icon stat-icon-purple" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
            <div><p className="stat-label">Total tasks</p><p className="stat-value">{tasks.length}</p></div>
            <span className="stat-caption">In your workspace</span>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-icon-blue" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </div>
            <div><p className="stat-label">Active tasks</p><p className="stat-value">{activeCount}</p></div>
            <span className="stat-caption">Ready for your focus</span>
          </article>
          <article className="stat-card">
            <div className="stat-icon stat-icon-green" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /></svg>
            </div>
            <div><p className="stat-label">Completed</p><p className="stat-value">{completedCount}</p></div>
            <span className="stat-caption">Great work so far</span>
          </article>
        </section>

        {error && (
          <div className="alert" role="alert">
            <span>{error}</span>
            <button type="button" className="alert-dismiss" onClick={() => setError('')} aria-label="Dismiss error">×</button>
          </div>
        )}

        <section className="workspace-grid" aria-label="Task workspace">
          <aside className="composer-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">MAKE IT HAPPEN</p>
                <h2>Add a task</h2>
              </div>
              <span className="panel-heading-icon" aria-hidden="true">+</span>
            </div>
            <p className="panel-description">Capture your next to-do and keep momentum going.</p>
            <TaskForm onTaskCreate={handleTaskCreate} />
          </aside>

          <section className="tasks-panel" aria-labelledby="tasks-heading">
            <div className="tasks-panel-heading">
              <div>
                <p className="eyebrow">STAY ON TRACK</p>
                <h2 id="tasks-heading">Your task list</h2>
              </div>
              <span className="task-count">{tasks.length}</span>
            </div>
            <TaskFilter currentFilter={filter} onFilterChange={handleFilterChange} />
            {tasks.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state-icon" aria-hidden="true">✓</span>
                <h3>Nothing on your list yet</h3>
                <p>Add a task to get your day moving.</p>
              </div>
            ) : (
              <TaskList
                tasks={filteredTasks}
                onToggle={handleTaskToggle}
                onDelete={handleTaskDelete}
                hasTasks={tasks.length > 0}
              />
            )}
            <footer className="tasks-footer">
              <span>{activeCount} task{activeCount === 1 ? '' : 's'} left to complete</span>
              <span>{completedCount} completed</span>
            </footer>
          </section>
        </section>
      </main>
    </div>
  );
};

export default App;