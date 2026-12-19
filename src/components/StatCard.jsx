
function StatCard({ title, value, description, icon, color }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className={`stat-icon ${color}`}>
          {icon}
        </span>

        <span className="stat-description">
          {description}
        </span>
      </div>

      <h2>{value}</h2>

      <p>{title}</p>
    </article>
  );
}

export default StatCard;
