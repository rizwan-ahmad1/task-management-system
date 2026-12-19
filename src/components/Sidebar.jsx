
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">T</div>
        <h2>TaskFlow</h2>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span>
            Dashboard
          </a>

          <a href="#tasks" className="nav-link">
            <span>☷</span>
            My Tasks
          </a>

          <a href="#upcoming" className="nav-link">
            <span>◷</span>
            Upcoming
          </a>

          <a href="#completed" className="nav-link">
            <span>✓</span>
            Completed
          </a>
        </nav>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">PREFERENCES</p>

        <nav className="sidebar-nav">
          <a href="#settings" className="nav-link">
            <span>⚙</span>
            Settings
          </a>
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-avatar">RA</div>
        <div>
          <h4>Rizwan Ahmad</h4>
          <p>Free Workspace</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
