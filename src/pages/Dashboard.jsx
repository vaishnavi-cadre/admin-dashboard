import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import {
  Users, Wrench, CheckCircle2, CreditCard,
  TrendingUp, AlertCircle, Clock, IndianRupee
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { customers, runningCustomers, completedCustomers, totalRevenue, totalPending, getWorkerName } = useApp();
  const navigate = useNavigate();

  const urgentJobs = runningCustomers.filter(c => {
    const days = (new Date(c.expectedDate) - new Date()) / 86400000;
    return days <= 2;
  });

  const recentActivity = [...customers]
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
    .slice(0, 5);

  return (
    <div className="page">
      {/* Stat Cards */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        <StatCard
          icon={<Users size={22} />}
          value={customers.length}
          label="Total Customers"
          sub="All time records"
          accentColor="linear-gradient(90deg, #6366f1, #8b5cf6)"
          iconColor="#6366f1"
          iconBg="rgba(99,102,241,0.15)"
        />
        <StatCard
          icon={<Wrench size={22} />}
          value={runningCustomers.length}
          label="Running Jobs"
          sub="Currently in workshop"
          accentColor="linear-gradient(90deg, #38bdf8, #6366f1)"
          iconColor="#38bdf8"
          iconBg="rgba(56,189,248,0.15)"
        />
        <StatCard
          icon={<CheckCircle2 size={22} />}
          value={completedCustomers.length}
          label="Completed Jobs"
          sub="Successfully delivered"
          accentColor="linear-gradient(90deg, #10b981, #059669)"
          iconColor="#10b981"
          iconBg="rgba(16,185,129,0.15)"
        />
        <StatCard
          icon={<IndianRupee size={22} />}
          value={`₹${totalPending.toLocaleString('en-IN')}`}
          label="Total Pending"
          sub={`₹${totalRevenue.toLocaleString('en-IN')} collected`}
          subColor="var(--success)"
          accentColor="linear-gradient(90deg, #ef4444, #f59e0b)"
          iconColor="#ef4444"
          iconBg="rgba(239,68,68,0.15)"
        />
      </div>

      <div className="grid-2" style={{ gap: '1.5rem' }}>
        {/* Urgent Jobs */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <AlertCircle size={18} color="var(--warning)" />
            <h4 style={{ color: 'var(--text)' }}>Urgent Jobs</h4>
            <span className="badge badge-warning" style={{ marginLeft: 'auto' }}>Due ≤ 2 days</span>
          </div>

          {urgentJobs.length === 0 ? (
            <div className="empty-state" style={{ padding: '2rem' }}>
              <CheckCircle2 size={32} color="var(--success)" />
              <h4 style={{ marginTop: '0.75rem' }}>All on schedule!</h4>
              <p>No urgent deliveries in the next 2 days.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {urgentJobs.map(job => {
                const daysLeft = Math.ceil((new Date(job.expectedDate) - new Date()) / 86400000);
                return (
                  <div key={job.id} style={{
                    background: 'var(--surface2)',
                    border: '1px solid rgba(245,158,11,0.2)',
                    borderRadius: 'var(--radius)',
                    padding: '0.85rem 1rem',
                    display: 'flex', alignItems: 'center', gap: '0.85rem',
                  }}>
                    <div className="avatar" style={{ background: 'var(--warning-dim)' }}>
                      <Clock size={16} color="var(--warning)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{job.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{job.vehicle}</div>
                      <div className="progress-bar" style={{ marginTop: '0.4rem' }}>
                        <div className="progress-fill" style={{ width: `${job.progress}%` }} />
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ color: daysLeft <= 0 ? 'var(--danger)' : 'var(--warning)', fontWeight: 700, fontSize: '0.85rem' }}>
                        {daysLeft <= 0 ? 'Overdue!' : `${daysLeft}d left`}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{job.progress}% done</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <Clock size={18} color="var(--primary)" />
            <h4 style={{ color: 'var(--text)' }}>Recent Activity</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {recentActivity.map(c => (
              <div key={c.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.85rem',
                padding: '0.7rem 0.85rem',
                background: 'var(--surface2)', borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
              }}>
                <div className="avatar" style={{ fontSize: '0.75rem' }}>
                  {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.vehicle.split('(')[0].trim()}</div>
                </div>
                <StatusBadge status={c.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Running Jobs Progress */}
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Wrench size={18} color="var(--info)" />
            <h4 style={{ color: 'var(--text)' }}>Active Jobs Overview</h4>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/running')}>View All</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {runningCustomers.slice(0, 5).map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '140px', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flexShrink: 0 }}>{c.name}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.vehicle.split('(')[0].trim()}</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: c.progress >= 70 ? 'var(--success)' : 'var(--primary)' }}>{c.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                </div>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', width: '80px', textAlign: 'right', flexShrink: 0 }}>
                {getWorkerName(c.worker).split(' ')[0]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
