
import TaskCard from "./TaskCard";

function TaskList({ tasks }) {
  return (
    <div className="task-list">
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
          />
        ))
      ) : (
        <p className="empty-message">
          No tasks available.
        </p>
      )}
    </div>
  );
}

export default TaskList;
