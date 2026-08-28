/**
 * Generic page template helper for quick page scaffolding
 */
export const PageShell = ({ title, subtitle, children, actions }) => (
  <div className="fade-in">
    <div className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
    {children}
  </div>
);

export const InfoCard = ({ icon, title, value, color = 'purple' }) => (
  <div className={`stat-card ${color}`}>
    <div className={`stat-icon ${color}`}>{icon}</div>
    <div className="stat-info">
      <div className="stat-label">{title}</div>
      <div className="stat-value">{value}</div>
    </div>
  </div>
);
