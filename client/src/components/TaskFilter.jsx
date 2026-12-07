const TaskFilter = ({ currentFilter, onFilterChange }) => {
  return (
    <div className="task-filter" role="group" aria-label="Filter tasks">
      {['all', 'active', 'completed'].map((filter) => (
        <button
          key={filter}
          type="button"
          className={currentFilter === filter ? 'filter-active' : 'filter-inactive'}
          aria-pressed={currentFilter === filter}
          onClick={() => onFilterChange(filter)}
        >
          {filter[0].toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;