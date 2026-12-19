import StatCard from "../components/StatCard";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const tasks = [
    {
      id: 1,
      title: "Complete React Dashboard",
      description: "Build the main dashboard interface.",
      priority: "High",
      category: "Development",
      dueDate: "Dec 20, 2026",
    },
    {
      id: 2,
      title: "Design Login Page",
      description: "Create a responsive login interface.",
      priority: "Medium",
      category: "Design",
      dueDate: "Dec 21, 2026",
    },
    {
      id: 3,
      title: "Study React Hooks",
      description: "Understand useState and useEffect.",
      priority: "High",
      category: "Learning",
      dueDate: "Dec 22, 2026",
    },
    {
      id: 4,
      title: "Update Project README",
      description: "Document project installation and features.",
      priority: "Low",
      category: "Documentation",
      dueDate: "Dec 23, 2026",
    },
  ];

  return (
    <main className="dashboard">
      <section className="welcome-section">
        <div>
          <h1>Good morning, Rizwan! 👋</h1>
          <p>Here's what's happening with your projects today.</p>
        </div>

        <button className="primary-button">
          + Create New Task
        </button>
      </section>

      <section className="stats-grid">
        <StatCard
          title="Total Tasks"
          value="24"
          description="All tasks"
          icon="▦"
          color="blue"
        />

        <StatCard
          title="Completed"
          value="12"
          description="Finished"
          icon="✓"
          color="green"
        />

        <StatCard
          title="In Progress"
          value="8"
          description="Ongoing"
          icon="◷"
          color="orange"
        />

        <StatCard
          title="Pending"
          value="4"
          description="Not started"
          icon="○"
          color="purple"
        />
      </section>

      <section className="dashboard-content">
        <div className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>Recent Tasks</h2>
              <p>Your latest activities and assignments.</p>
            </div>

            <button className="text-button">
              View All
            </button>
          </div>

          <div className="task-list">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>

        <aside className="upcoming-section">
          <h2>Upcoming Deadlines</h2>
          <p className="upcoming-subtitle">
            Keep track of your important dates.
          </p>

          <div className="deadline-item">
            <span className="deadline-date">20</span>
            <div>
              <h4>Complete React Dashboard</h4>
              <p>December 20, 2026</p>
            </div>
          </div>

          <div className="deadline-item">
            <span className="deadline-date">21</span>
            <div>
              <h4>Design Login Page</h4>
              <p>December 21, 2026</p>
            </div>
          </div>

          <div className="deadline-item">
            <span className="deadline-date">22</span>
            <div>
              <h4>Study React Hooks</h4>
              <p>December 22, 2026</p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Dashboard;