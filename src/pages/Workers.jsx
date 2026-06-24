import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import { Phone, Star, Briefcase, CheckCircle2, Wrench, Award } from 'lucide-react';

const SPECIALIZATION_COLORS = {
  'Engine & Transmission':    { bg: 'rgba(99,102,241,0.12)',  color: '#6366f1' },
  'Electrical & Carburetor':  { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' },
  'Body Work & Painting':     { bg: 'rgba(16,185,129,0.12)', color: '#10b981' },
  'Tyres & Brakes':           { bg: 'rgba(239,68,68,0.12)',  color: '#ef4444' },
  'Suspension & Fork':        { bg: 'rgba(56,189,248,0.12)', color: '#38bdf8' },
};

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={13}
          fill={s <= Math.round(rating) ? 'var(--warning)' : 'none'}
          color={s <= Math.round(rating) ? 'var(--warning)' : 'var(--border2)'}
        />
      ))}
      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--warning)', marginLeft: '0.2rem' }}>{rating}</span>
    </div>
  );
}

export default function Workers() {
  const { workers, runningCustomers, getWorkerName } = useApp();

  const workerJobs = (wid) => runningCustomers.filter(c => c.worker === wid);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Worker Details</h2>
          <p>{workers.length} mechanics in your team</p>
        </div>
      </div>

      {/* Summary Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>{workers.length}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Total Mechanics</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>
            {workers.reduce((s, w) => s + w.completedThisMonth, 0)}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Jobs This Month</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--warning)' }}>
            {(workers.reduce((s, w) => s + w.rating, 0) / workers.length).toFixed(1)}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Avg Team Rating</div>
        </div>
      </div>

      {/* Worker Cards */}
      <div className="grid-3" style={{ gap: '1.25rem' }}>
        {workers.map(w => {
          const spec = SPECIALIZATION_COLORS[w.specialization] || { bg: 'var(--surface3)', color: 'var(--text-muted)' };
          const activeJobs = workerJobs(w.id);

          return (
            <div key={w.id} className="worker-card">
              {/* Header */}
              <div className="worker-header">
                <div className="avatar avatar-lg" style={{ fontSize: '1rem' }}>
                  {w.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>{w.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>{w.role}</div>
                  <StarRating rating={w.rating} />
                </div>
                <span style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: w.activeJobs < 3 ? 'var(--success)' : 'var(--warning)',
                  boxShadow: `0 0 8px ${w.activeJobs < 3 ? 'var(--success)' : 'var(--warning)'}`,
                  flexShrink: 0,
                }} title={w.activeJobs < 3 ? 'Available' : 'Busy'} />
              </div>

              {/* Specialization */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 600, padding: '0.2rem 0.65rem', borderRadius: '99px', background: spec.bg, color: spec.color }}>
                  ⚙️ {w.specialization}
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', background: 'var(--surface3)', padding: '0.2rem 0.6rem', borderRadius: '99px' }}>
                  {w.experience}
                </span>
              </div>

              {/* Stats */}
              <div className="worker-stats">
                <div className="worker-stat">
                  <div className="worker-stat-val" style={{ color: 'var(--info)' }}>{activeJobs.length}</div>
                  <div className="worker-stat-lbl">Active Jobs</div>
                </div>
                <div className="worker-stat">
                  <div className="worker-stat-val" style={{ color: 'var(--success)' }}>{w.completedThisMonth}</div>
                  <div className="worker-stat-lbl">This Month</div>
                </div>
                <div className="worker-stat">
                  <div className="worker-stat-val">{w.totalCompleted}</div>
                  <div className="worker-stat-lbl">All Time</div>
                </div>
                <div className="worker-stat">
                  <div className="worker-stat-val" style={{ color: 'var(--warning)', fontSize: '1.1rem' }}>{w.rating}</div>
                  <div className="worker-stat-lbl">Rating</div>
                </div>
              </div>

              {/* Contact */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', padding: '0.5rem 0', borderTop: '1px solid var(--border)' }}>
                <Phone size={13} />
                {w.phone}
                {w.totalCompleted >= 150 && (
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.72rem', color: 'var(--warning)', fontWeight: 600 }}>
                    <Award size={12} /> Senior
                  </span>
                )}
              </div>

              {/* Active Jobs List */}
              {activeJobs.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Current Jobs
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {activeJobs.map(job => (
                      <div key={job.id} style={{
                        background: 'var(--surface2)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.45rem 0.65rem',
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                        <div>
                          <span style={{ fontWeight: 600, color: 'var(--text)' }}>{job.name}</span>
                          <span style={{ color: 'var(--text-muted)' }}> · {job.vehicle.split('(')[0].trim()}</span>
                        </div>
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{job.progress}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
