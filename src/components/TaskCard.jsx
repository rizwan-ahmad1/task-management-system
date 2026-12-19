function TaskCard({ task }) {
  return (
    <div className="task-card">
      <div className="task-card-content">
        <div>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>

        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <div className="task-card-footer">
        <span className="task-category">
          {task.category}
        </span>

        <span className="task-date">
          ◷ {task.dueDate}
        </span>
      </div>
    </div>
  );
}

export default TaskCard;