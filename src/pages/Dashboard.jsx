
import StatsGrid from "../components/StatsGrid";
import TaskList from "../components/TaskList";
import Panel from "../components/Panel";

import {
  tasks,
  getDashboardStats,
} from "../data/dashboardData";

function Dashboard() {
  const stats = getDashboardStats(tasks);

  const upcomingTasks = tasks
    .filter((task) => task.status !== "Completed")
    .slice(0, 3);

  return (
    <main className="dashboard">

      {/* Welcome Section */}
      <section className="welcome-section">
        <div>
          <h1>Good morning, Rizwan! 👋</h1>
          <p>
            Here's what's happening with your projects today.
          </p>
        </div>

        <button className="primary-button">
          + Create New Task
        </button>
      </section>

      {/* Statistics */}
      <StatsGrid stats={stats} />

      {/* Dashboard Content */}
      <section className="dashboard-content">

        {/* Recent Tasks */}
        <Panel
          title="Recent Tasks"
          description="Your latest activities and assignments."
        >
          <TaskList tasks={tasks} />
        </Panel>

        {/* Upcoming Deadlines */}
        <Panel
          title="Upcoming Deadlines"
          description="Keep track of your important dates."
        >
          {upcomingTasks.map((task) => (
            <div className="deadline-item" key={task.id}>
              <span className="deadline-date">
                {task.dueDate.split(" ")[1].replace(",", "")}
              </span>

              <div>
                <h4>{task.title}</h4>
                <p>{task.dueDate}</p>
              </div>
            </div>
          ))}
        </Panel>

      </section>
    </main>
  );
}

export default Dashboard;
