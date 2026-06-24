import { useState } from 'react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import { Search, CheckCircle2, Calendar, IndianRupee, User } from 'lucide-react';

export default function CompletedWork() {
  const { completedCustomers, getWorkerName } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = completedCustomers.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.vehicle.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' ? true :
      filter === 'paid' ? c.paymentStatus === 'paid' :
      filter === 'pending' ? c.paymentStatus !== 'paid' : true;
    return matchSearch && matchFilter;
  });

  const totalAmount   = filtered.reduce((s, c) => s + (c.actualCost || c.estimatedCost), 0);
  const collectedAmt  = filtered.reduce((s, c) => s + (c.paid || 0), 0);
  const pendingAmount = totalAmount - collectedAmt;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Completed Work</h2>
          <p>{completedCustomers.length} jobs successfully delivered</p>
        </div>
      </div>

      {/* Summary Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.75rem' }}>
        {[
          { label: 'Total Billed', value: `₹${totalAmount.toLocaleString('en-IN')}`, color: 'var(--primary)' },
          { label: 'Collected',    value: `₹${collectedAmt.toLocaleString('en-IN')}`, color: 'var(--success)' },
          { label: 'Pending',      value: `₹${pendingAmount.toLocaleString('en-IN')}`, color: 'var(--danger)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-input-wrap" style={{ flex: 1 }}>
          <Search size={16} />
          <input className="form-input" placeholder="Search completed jobs..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['all', 'paid', 'pending'].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Mechanic</th>
              <th>Completed</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  <CheckCircle2 size={32} style={{ display: 'block', margin: '0 auto 0.75rem' }} />
                  No completed jobs match your filter.
                </td>
              </tr>
            ) : filtered.map((c, i) => {
              const total = c.actualCost || c.estimatedCost;
              const pending = total - (c.paid || 0);
              return (
                <tr key={c.id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div className="avatar" style={{ width: 32, height: 32, fontSize: '0.7rem' }}>
                        {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{c.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text)', maxWidth: '180px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {c.vehicle}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem' }}>
                      <User size={13} color="var(--text-muted)" />
                      {getWorkerName(c.worker).split(' ')[0]}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      <Calendar size={13} />
                      {new Date(c.completedDate).toLocaleDateString('en-IN')}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>
                      ₹{total.toLocaleString('en-IN')}
                    </div>
                  </td>
                  <td>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--success)' }}>
                        ₹{(c.paid || 0).toLocaleString('en-IN')}
                      </div>
                      {pending > 0 && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--danger)' }}>
                          −₹{pending.toLocaleString('en-IN')} due
                        </div>
                      )}
                    </div>
                  </td>
                  <td><StatusBadge status={c.paymentStatus} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
