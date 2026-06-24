export default function StatCard({ icon, value, label, sub, subColor, accentColor, iconBg, iconColor }) {
  return (
    <div className="stat-card" style={{
      '--card-accent': accentColor || 'linear-gradient(90deg, var(--primary), var(--accent))',
      '--card-color':  iconColor   || 'var(--primary)',
      '--card-icon-bg':iconBg      || 'var(--primary-glow)',
      '--card-icon-color': iconColor || 'var(--primary)',
    }}>
      <div className="stat-card-glow" style={{ background: iconColor }} />
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-label">{label}</div>
      {sub && (
        <div className="stat-card-sub" style={{ color: subColor || 'var(--text-muted)' }}>
          {sub}
        </div>
      )}
    </div>
  );
}
