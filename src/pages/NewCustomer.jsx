import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserPlus, CheckCircle2 } from 'lucide-react';

const STATUS_COLORS = {
  idle: '',
  success: 'var(--success)',
};

export default function NewCustomer() {
  const { dispatch, rawWorkers } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', vehicle: '', vehicleNo: '',
    problem: '', worker: '', estimatedCost: '',
    expectedDate: '', notes: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())        e.name         = 'Customer name is required';
    if (!form.phone.trim())       e.phone        = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.trim())) e.phone = 'Enter valid 10-digit number';
    if (!form.vehicle.trim())     e.vehicle      = 'Vehicle details are required';
    if (!form.problem.trim())     e.problem      = 'Problem description is required';
    if (!form.worker)             e.worker       = 'Assign a worker';
    if (!form.estimatedCost)      e.estimatedCost= 'Estimated cost is required';
    if (!form.expectedDate)       e.expectedDate = 'Expected delivery date is required';
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setErrors(er => ({ ...er, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const id = 'C' + String(Date.now()).slice(-6);
    dispatch({
      type: 'ADD_CUSTOMER',
      payload: {
        id, name: form.name.trim(), phone: form.phone.trim(),
        vehicle: `${form.vehicle.trim()} (${form.vehicleNo.trim() || 'N/A'})`,
        problem: form.problem.trim(),
        worker: form.worker,
        estimatedCost: Number(form.estimatedCost),
        startDate: new Date().toISOString().slice(0, 10),
        expectedDate: form.expectedDate,
        progress: 0, status: 'running',
        notes: form.notes.trim(),
      },
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name:'',phone:'',vehicle:'',vehicleNo:'',problem:'',worker:'',estimatedCost:'',expectedDate:'',notes:'' });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center', animation: 'fadeIn 0.4s ease' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'var(--success-dim)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem',
            border: '2px solid rgba(16,185,129,0.3)',
          }}>
            <CheckCircle2 size={40} color="var(--success)" />
          </div>
          <h2 style={{ color: 'var(--text)', marginBottom: '0.5rem' }}>Customer Added!</h2>
          <p>The job has been registered and assigned to the workshop.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>New Customer Entry</h2>
          <p>Register a new vehicle service job</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Form */}
        <div className="card">
          <form className="modal-form" onSubmit={handleSubmit} noValidate>

            {/* Customer Info */}
            <h4 style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
              👤 Customer Information
            </h4>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Customer Name *</label>
                <input className="form-input" placeholder="e.g. Suresh Patil" value={form.name} onChange={handleChange('name')} />
                {errors.name && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input className="form-input" placeholder="10-digit mobile" type="tel" maxLength={10} value={form.phone} onChange={handleChange('phone')} />
                {errors.phone && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.phone}</span>}
              </div>
            </div>

            {/* Vehicle Info */}
            <h4 style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginTop: '0.5rem' }}>
              🏍️ Vehicle Details
            </h4>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Vehicle Make & Model *</label>
                <input className="form-input" placeholder="e.g. Honda Activa 6G" value={form.vehicle} onChange={handleChange('vehicle')} />
                {errors.vehicle && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.vehicle}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Vehicle Number</label>
                <input className="form-input" placeholder="e.g. MH-12-AB-1234" value={form.vehicleNo} onChange={handleChange('vehicleNo')} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Problem Description *</label>
              <textarea className="form-textarea" placeholder="Describe the issue in detail (e.g. Engine making noise, self-start not working...)" value={form.problem} onChange={handleChange('problem')} />
              {errors.problem && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.problem}</span>}
            </div>

            {/* Service Info */}
            <h4 style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', marginTop: '0.5rem' }}>
              🔧 Service Details
            </h4>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Assign Worker *</label>
                <select className="form-select" value={form.worker} onChange={handleChange('worker')}>
                  <option value="">Select mechanic...</option>
                  {rawWorkers.map(w => (
                    <option key={w.id} value={w.id}>{w.name} — {w.role}</option>
                  ))}
                </select>
                {errors.worker && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.worker}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Estimated Cost (₹) *</label>
                <input className="form-input" type="number" placeholder="e.g. 2500" min={0} value={form.estimatedCost} onChange={handleChange('estimatedCost')} />
                {errors.estimatedCost && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.estimatedCost}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Expected Delivery Date *</label>
                <input className="form-input" type="date" min={new Date().toISOString().slice(0, 10)} value={form.expectedDate} onChange={handleChange('expectedDate')} />
                {errors.expectedDate && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.expectedDate}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Additional Notes</label>
                <input className="form-input" placeholder="Any special instructions..." value={form.notes} onChange={handleChange('notes')} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                <UserPlus size={18} />
                Register Customer Job
              </button>
              <button type="button" className="btn btn-ghost" onClick={() =>
                setForm({ name:'',phone:'',vehicle:'',vehicleNo:'',problem:'',worker:'',estimatedCost:'',expectedDate:'',notes:'' })
              }>
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Info Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <h4 style={{ color: 'var(--text)', marginBottom: '1rem' }}>📋 Intake Checklist</h4>
            {[
              'Collect customer phone number',
              'Note exact vehicle model & number',
              'Describe problem clearly',
              'Give estimated cost in writing',
              'Set realistic delivery date',
              'Assign available mechanic',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.45rem 0', borderBottom: i < 5 ? '1px solid var(--border)' : 'none' }}>
                <CheckCircle2 size={14} color="var(--success)" />
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ background: 'var(--primary-glow)', borderColor: 'rgba(99,102,241,0.25)' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>💡 Tip</h4>
            <p style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>
              Always take a photo of the vehicle condition before starting work. This protects both the workshop and the customer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
