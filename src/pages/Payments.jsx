import { useState } from 'react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import StatCard from '../components/StatCard';
import { Search, IndianRupee, TrendingUp, AlertCircle, CheckCircle2, Plus } from 'lucide-react';

export default function Payments() {
  const { completedCustomers, totalRevenue, totalPending, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [payModal, setPayModal] = useState(null);
  const [payAmount, setPayAmount] = useState('');

  const filtered = completedCustomers.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.vehicle.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all'     ? true :
      filter === 'unpaid'  ? c.paymentStatus === 'unpaid' :
      filter === 'partial' ? c.paymentStatus === 'partial' :
      filter === 'paid'    ? c.paymentStatus === 'paid'   : true;
    return matchSearch && matchFilter;
  });

  const totalBilled = completedCustomers.reduce((s, c) => s + (c.actualCost || c.estimatedCost), 0);
  const collectionRate = totalBilled > 0 ? Math.round((totalRevenue / totalBilled) * 100) : 0;

  const unpaidCount  = completedCustomers.filter(c => c.paymentStatus === 'unpaid').length;
  const partialCount = completedCustomers.filter(c => c.paymentStatus === 'partial').length;

  const handleRecordPayment = () => {
    const amt = Number(payAmount);
    if (!amt || amt <= 0) return;
    dispatch({ type: 'RECORD_PAYMENT', id: payModal.id, amount: amt });
    setPayModal(null);
    setPayAmount('');
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Payment Tracker</h2>
          <p>Customer-wise payment status — कोणता customer किती pending आहे</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        <StatCard
          icon={<IndianRupee size={22} />}
          value={`₹${totalBilled.toLocaleString('en-IN')}`}
          label="Total Billed"
          sub="All completed jobs"
          accentColor="linear-gradient(90deg, #6366f1, #8b5cf6)"
          iconColor="#6366f1"
          iconBg="rgba(99,102,241,0.15)"
        />
        <StatCard
          icon={<TrendingUp size={22} />}
          value={`₹${totalRevenue.toLocaleString('en-IN')}`}
          label="Collected"
          sub={`${collectionRate}% collection rate`}
          subColor="var(--success)"
          accentColor="linear-gradient(90deg, #10b981, #059669)"
          iconColor="#10b981"
          iconBg="rgba(16,185,129,0.15)"
        />
        <StatCard
          icon={<AlertCircle size={22} />}
          value={`₹${totalPending.toLocaleString('en-IN')}`}
          label="Total Pending"
          sub={`${unpaidCount} unpaid · ${partialCount} partial`}
          subColor="var(--danger)"
          accentColor="linear-gradient(90deg, #ef4444, #dc2626)"
          iconColor="#ef4444"
          iconBg="rgba(239,68,68,0.15)"
        />
        <StatCard
          icon={<CheckCircle2 size={22} />}
          value={completedCustomers.filter(c => c.paymentStatus === 'paid').length}
          label="Fully Paid"
          sub="Cleared customers"
          subColor="var(--success)"
          accentColor="linear-gradient(90deg, #f59e0b, #d97706)"
          iconColor="#f59e0b"
          iconBg="rgba(245,158,11,0.15)"
        />
      </div>

      {/* Collection Progress Bar */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <div>
            <h4 style={{ color: 'var(--text)' }}>Overall Collection Progress</h4>
            <p style={{ fontSize: '0.78rem', marginTop: '0.1rem' }}>₹{totalRevenue.toLocaleString('en-IN')} collected out of ₹{totalBilled.toLocaleString('en-IN')}</p>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: collectionRate >= 70 ? 'var(--success)' : 'var(--warning)' }}>
            {collectionRate}%
          </div>
        </div>
        <div className="progress-bar" style={{ height: '12px' }}>
          <div className="progress-fill" style={{ width: `${collectionRate}%`, background: 'linear-gradient(90deg, var(--success), #34d399)' }} />
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-input-wrap" style={{ flex: 1 }}>
          <Search size={16} />
          <input className="form-input" placeholder="Search by customer name or vehicle..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['all', 'unpaid', 'partial', 'paid'].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Completed</th>
              <th>Total Bill</th>
              <th>Amount Paid</th>
              <th>Pending Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  No records found.
                </td>
              </tr>
            ) : filtered.map(c => {
              const total   = c.actualCost || c.estimatedCost;
              const paid    = c.paid || 0;
              const pending = total - paid;
              const pct     = Math.round((paid / total) * 100);

              return (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                      <div className="avatar" style={{ width: 34, height: 34, fontSize: '0.72rem' }}>
                        {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{c.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '160px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {c.vehicle}
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {new Date(c.completedDate).toLocaleDateString('en-IN')}
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--text)' }}>₹{total.toLocaleString('en-IN')}</span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--success)' }}>₹{paid.toLocaleString('en-IN')}</span>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{pct}%</div>
                  </td>
                  <td>
                    {pending > 0 ? (
                      <span style={{
                        fontWeight: 700, fontSize: '0.95rem',
                        color: c.paymentStatus === 'unpaid' ? 'var(--danger)' : 'var(--warning)',
                      }}>
                        ₹{pending.toLocaleString('en-IN')}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--success)', fontWeight: 600 }}>—</span>
                    )}
                  </td>
                  <td><StatusBadge status={c.paymentStatus} /></td>
                  <td>
                    {c.paymentStatus !== 'paid' && (
                      <button className="btn btn-primary btn-sm" onClick={() => { setPayModal(c); setPayAmount(''); }}>
                        <Plus size={13} />
                        Collect
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Payment Modal */}
      {payModal && (
        <Modal title="Record Payment" onClose={() => setPayModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ background: 'var(--surface2)', borderRadius: 'var(--radius)', padding: '1rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '0.3rem' }}>{payModal.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>{payModal.vehicle}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', textAlign: 'center' }}>
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text)' }}>₹{(payModal.actualCost || payModal.estimatedCost).toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Total</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--success)' }}>₹{(payModal.paid || 0).toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Paid</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--danger)' }}>₹{((payModal.actualCost || payModal.estimatedCost) - (payModal.paid || 0)).toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Due</div>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Amount Received (₹)</label>
              <input className="form-input" type="number" placeholder="Enter amount collected..." min={1}
                max={(payModal.actualCost || payModal.estimatedCost) - (payModal.paid || 0)}
                value={payAmount} onChange={e => setPayAmount(e.target.value)} autoFocus />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[500, 1000, 2000].map(amt => (
                <button key={amt} className="btn btn-ghost btn-sm"
                  onClick={() => setPayAmount(String(Math.min(amt, (payModal.actualCost || payModal.estimatedCost) - (payModal.paid || 0))))}>
                  +₹{amt}
                </button>
              ))}
              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--success)' }}
                onClick={() => setPayAmount(String((payModal.actualCost || payModal.estimatedCost) - (payModal.paid || 0)))}>
                Full Amount
              </button>
            </div>

            <div className="modal-footer" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', margin: 0 }}>
              <button className="btn btn-ghost" onClick={() => setPayModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleRecordPayment} disabled={!payAmount || Number(payAmount) <= 0}>
                <CheckCircle2 size={16} />
                Record Payment
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
