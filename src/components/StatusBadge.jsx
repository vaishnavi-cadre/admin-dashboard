const MAP = {
  running:   { cls: 'badge-info',    label: 'In Progress' },
  completed: { cls: 'badge-success', label: 'Completed'   },
  paid:      { cls: 'badge-success', label: 'Paid'        },
  partial:   { cls: 'badge-warning', label: 'Partial'     },
  unpaid:    { cls: 'badge-danger',  label: 'Unpaid'      },
};

export default function StatusBadge({ status }) {
  const m = MAP[status] || { cls: 'badge-muted', label: status };
  return <span className={`badge ${m.cls}`}>{m.label}</span>;
}
