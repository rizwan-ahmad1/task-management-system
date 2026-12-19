
function Panel({ title, description, children }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </div>

      <div className="panel-content">
        {children}
      </div>
    </section>
  );
}

export default Panel;
