import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, UserPlus, Wrench, CheckCircle2,
  CreditCard, Users, Gauge
} from 'lucide-react';

export default function Sidebar() {
  const { runningCustomers, completedCustomers, customers } = useApp();

  const unpaidCount = completedCustomers.filter(c => c.paymentStatus !== 'paid').length;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Gauge size={20} color="#fff" />
        </div>
        <div className="logo-text">
          <h3>Shree Garage</h3>
          <span>Management System</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-section-label">Overview</span>

        <NavLink to="/" end className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <LayoutDashboard size={18} className="nav-icon" />
          Dashboard
        </NavLink>

        <span className="nav-section-label">Customers</span>

        <NavLink to="/new-customer" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <UserPlus size={18} className="nav-icon" />
          New Customer Entry
        </NavLink>

        <NavLink to="/running" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <Wrench size={18} className="nav-icon" />
          Running Work
          {runningCustomers.length > 0 && (
            <span className="nav-badge">{runningCustomers.length}</span>
          )}
        </NavLink>

        <NavLink to="/completed" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <CheckCircle2 size={18} className="nav-icon" />
          Completed Work
        </NavLink>

        <span className="nav-section-label">Finance & Team</span>

        <NavLink to="/payments" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <CreditCard size={18} className="nav-icon" />
          Payments
          {unpaidCount > 0 && (
            <span className="nav-badge" style={{ background: 'var(--danger)' }}>{unpaidCount}</span>
          )}
        </NavLink>

        <NavLink to="/workers" className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <Users size={18} className="nav-icon" />
          Worker Details
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-info">
          <div className="avatar">SG</div>
          <div>
            <h4>Shree Garage</h4>
            <p>Pune, Maharashtra</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
