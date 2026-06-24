import { useState } from 'react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { Search, Wrench, CheckCircle2, Calendar, User, SlidersHorizontal } from 'lucide-react';

export default function RunningWork() {
  const { runningCustomers, getWorkerName, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [progressInput, setProgressInput] = useState('');
  const [confirmId, setConfirmId] = useState(null);

  const filtered = runningCustomers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.vehicle.toLowerCase().includes(search.toLowerCase()) ||
    getWorkerName(c.worker).toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateProgress = () => {
    const val = Math.min(99, Math.max(0, Number(progressInput)));
    dispatch({ type: 'UPDATE_PROGRESS', id: selectedJob.id, progress: val });
    setSelectedJob(null);
  };

  const handleMarkCompleted = (id) => {
    dispatch({ type: 'MARK_COMPLETED', id });
    setConfirmId(null);
  };

  const daysLeft = (date) => Math.ceil((new Date(date) - new Date()) / 86400000);
  const urgencyColor = (days) => days <= 0 ? 'var(--danger)' : days <= 2 ? 'var(--warning)' : 'var(--text-muted)';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Running Work</h2>
          <p>{runningCustomers.length} active jobs in progress</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={16} />
          <input className="form-input" placeholder="Search by name, vehicle, or mechanic..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Showing {filtered.length} of {runningCustomers.length}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <Wrench size={48} />
          <h4>No running jobs found</h4>
          <p>No jobs match your search criteria.</p>
        </div>
      ) : (
        <div className="grid-3" style={{ gap: '1.25rem' }}>
          {filtered.map(c => {
            const days = daysLeft(c.expectedDate);
            return (
              <div key={c.id} className="card" style={{
                display: 'flex', flexDirection: 'column', gap: '1rem',
                borderColor: days <= 0 ? 'rgba(239,68,68,0.35)' : days <= 2 ? 'rgba(245,158,11,0.3)' : 'var(--border)',
              }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="avatar">
                      {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{c.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.id} · {c.phone}</div>
                    </div>
                  </div>
                  <StatusBadge status="running" />
                </div>

                {/* Vehicle */}
                <div style={{ background: 'var(--surface2)', borderRadius: 'var(--radius)', padding: '0.65rem 0.85rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <div style={{ color: 'var(--text)', fontWeight: 600, marginBottom: '0.2rem' }}>{c.vehicle}</div>
                  <div style={{ lineHeight: 1.5 }}>{c.problem}</div>
                </div>

                {/* Progress */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.78rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Progress</span>
                    <span style={{ fontWeight: 700, color: c.progress >= 70 ? 'var(--success)' : 'var(--primary)' }}>{c.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>

                {/* Meta Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
                    <User size={12} />
                    <span>{getWorkerName(c.worker).split(' ')[0]}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: urgencyColor(days) }}>
                    <Calendar size={12} />
                    <span>{days <= 0 ? 'Overdue!' : `${days}d left`}</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)' }}>
                    Started: {new Date(c.startDate).toLocaleDateString('en-IN')}
                  </div>
                  <div style={{ fontWeight: 600, color: 'var(--text)' }}>
                    ₹{c.estimatedCost.toLocaleString('en-IN')}
                  </div>
                </div>

                {c.notes && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--warning)', background: 'var(--warning-dim)', padding: '0.4rem 0.65rem', borderRadius: 'var(--radius-sm)', borderLeft: '2px solid var(--warning)' }}>
                    📝 {c.notes}
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                  <button className="btn btn-ghost btn-sm" style={{ flex: 1 }}
                    onClick={() => { setSelectedJob(c); setProgressInput(String(c.progress)); }}>
                    <SlidersHorizontal size={14} />
                    Update
                  </button>
                  <button className="btn btn-success btn-sm" style={{ flex: 1 }}
                    onClick={() => setConfirmId(c.id)}>
                    <CheckCircle2 size={14} />
                    Complete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Update Progress Modal */}
      {selectedJob && (
        <Modal title={`Update Progress — ${selectedJob.name}`} onClose={() => setSelectedJob(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ background: 'var(--surface2)', borderRadius: 'var(--radius)', padding: '0.85rem 1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text)' }}>{selectedJob.vehicle}</strong><br />
              {selectedJob.problem}
            </div>

            <div className="form-group">
              <label className="form-label">Progress Percentage</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input type="range" min={0} max={99} value={progressInput}
                  onChange={e => setProgressInput(e.target.value)}
                  style={{ flex: 1, accentColor: 'var(--primary)' }} />
                <span style={{ minWidth: '42px', textAlign: 'right', fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary)' }}>{progressInput}%</span>
              </div>
            </div>

            <div className="progress-bar" style={{ height: '10px' }}>
              <div className="progress-fill" style={{ width: `${progressInput}%` }} />
            </div>

            <div className="modal-footer" style={{ borderTop: 'none', padding: 0, margin: 0 }}>
              <button className="btn btn-ghost" onClick={() => setSelectedJob(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpdateProgress}>Save Progress</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Confirm Complete Modal */}
      {confirmId && (
        <Modal title="Mark as Completed?" onClose={() => setConfirmId(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
              This will move the job to <strong>Completed Work</strong> and set payment status to <span style={{ color: 'var(--danger)' }}>Unpaid</span>. Make sure the vehicle is ready for delivery.
            </p>
            <div className="modal-footer" style={{ borderTop: 'none', padding: 0, margin: 0 }}>
              <button className="btn btn-ghost" onClick={() => setConfirmId(null)}>Cancel</button>
              <button className="btn btn-success" onClick={() => handleMarkCompleted(confirmId)}>
                <CheckCircle2 size={16} />
                Yes, Mark Completed
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
