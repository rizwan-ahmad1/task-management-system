function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h2>Dashboard</h2>
        <p>Manage your work and stay productive.</p>
      </div>

      <div className="header-actions">
        <button className="notification-button">
          ♧
          <span className="notification-dot"></span>
        </button>

        <div className="header-profile">
          <div className="profile-avatar">RA</div>
          <div className="profile-info">
            <h4>Rizwan Ahmad</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;