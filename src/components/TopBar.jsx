import { useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

const routeMeta = {
  '/':             { title: 'Dashboard',         desc: 'Overview of your garage operations' },
  '/new-customer': { title: 'New Customer Entry', desc: 'Register a new vehicle service job' },
  '/running':      { title: 'Running Work',       desc: 'All in-progress vehicle repairs' },
  '/completed':    { title: 'Completed Work',     desc: 'Successfully finished service jobs' },
  '/payments':     { title: 'Payment Tracker',    desc: 'Track pending & collected payments' },
  '/workers':      { title: 'Worker Details',     desc: 'Mechanic profiles & performance' },
};

export default function TopBar() {
  const location = useLocation();
  const meta = routeMeta[location.pathname] || routeMeta['/'];
  const { completedCustomers } = useApp();
  const alerts = completedCustomers.filter(c => c.paymentStatus === 'unpaid').length;

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2>{meta.title}</h2>
        <p>{meta.desc}</p>
      </div>
      <div className="topbar-right">
        <span className="topbar-date">{dateStr}</span>
        <div style={{ position: 'relative' }}>
          <button className="btn btn-ghost" style={{ padding: '0.45rem 0.7rem' }} title="Alerts">
            <Bell size={17} />
          </button>
          {alerts > 0 && (
            <span style={{
              position: 'absolute', top: '-5px', right: '-5px',
              background: 'var(--danger)', color: '#fff',
              width: '17px', height: '17px', borderRadius: '50%',
              fontSize: '0.6rem', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{alerts}</span>
          )}
        </div>
        <div className="topbar-indicator" title="System Online" />
      </div>
    </header>
  );
}
