import { createContext, useContext, useReducer } from 'react';

// ─── Initial Hardcoded Data ────────────────────────────
const initialCustomers = [
  // Running / In Progress
  {
    id: 'C001', name: 'Suresh Patil', phone: '9823456701',
    vehicle: 'Honda Activa (MH-12-AB-1234)', problem: 'Engine noise, oil leakage, brake adjustment',
    worker: 'W001', startDate: '2026-06-10', expectedDate: '2026-06-26',
    estimatedCost: 3500, progress: 65, status: 'running', notes: 'Parts ordered',
  },
  {
    id: 'C002', name: 'Ramesh Shinde', phone: '9876543210',
    vehicle: 'Bajaj Pulsar 150 (MH-14-CD-5678)', problem: 'Clutch plate replacement, carburetor cleaning',
    worker: 'W002', startDate: '2026-06-14', expectedDate: '2026-06-27',
    estimatedCost: 5200, progress: 40, status: 'running', notes: '',
  },
  {
    id: 'C003', name: 'Priya Deshmukh', phone: '9765432109',
    vehicle: 'Hero Splendor (MH-15-EF-9012)', problem: 'Full service, chain replacement, tyre check',
    worker: 'W001', startDate: '2026-06-18', expectedDate: '2026-06-28',
    estimatedCost: 2800, progress: 80, status: 'running', notes: 'Tyre needs replacement, waiting for customer approval',
  },
  {
    id: 'C004', name: 'Vijay Jadhav', phone: '9654321098',
    vehicle: 'Royal Enfield Bullet (MH-09-GH-3456)', problem: 'Electrical fault, headlight not working, horn issue',
    worker: 'W003', startDate: '2026-06-20', expectedDate: '2026-06-29',
    estimatedCost: 4100, progress: 30, status: 'running', notes: '',
  },
  {
    id: 'C005', name: 'Sunita Kulkarni', phone: '9543210987',
    vehicle: 'TVS Jupiter (MH-11-IJ-7890)', problem: 'Battery dead, self start not working',
    worker: 'W002', startDate: '2026-06-22', expectedDate: '2026-06-30',
    estimatedCost: 2200, progress: 20, status: 'running', notes: 'New battery ordered',
  },
  {
    id: 'C006', name: 'Anil Mane', phone: '9432109876',
    vehicle: 'Yamaha FZ (MH-20-KL-2345)', problem: 'Fork oil leakage, front brake pads worn',
    worker: 'W004', startDate: '2026-06-21', expectedDate: '2026-06-28',
    estimatedCost: 3800, progress: 55, status: 'running', notes: '',
  },
  {
    id: 'C007', name: 'Kavita Bhosale', phone: '9321098765',
    vehicle: 'Honda CB Shine (MH-16-MN-6789)', problem: 'Silencer replacement, exhaust leak',
    worker: 'W005', startDate: '2026-06-23', expectedDate: '2026-07-01',
    estimatedCost: 1900, progress: 10, status: 'running', notes: '',
  },
  {
    id: 'C008', name: 'Sandip More', phone: '9210987654',
    vehicle: 'Bajaj CT100 (MH-04-OP-1111)', problem: 'Complete overhaul, engine rebuild',
    worker: 'W003', startDate: '2026-06-15', expectedDate: '2026-07-05',
    estimatedCost: 8500, progress: 45, status: 'running', notes: 'Major repair, piston rings replaced',
  },

  // Completed
  {
    id: 'C009', name: 'Mahesh Pawar', phone: '9109876543',
    vehicle: 'Hero HF Deluxe (MH-12-QR-2222)', problem: 'Carburetor cleaning, air filter change',
    worker: 'W001', startDate: '2026-06-01', expectedDate: '2026-06-05',
    estimatedCost: 1800, actualCost: 1800, completedDate: '2026-06-04',
    status: 'completed', paid: 1800, paymentStatus: 'paid',
  },
  {
    id: 'C010', name: 'Rekha Gaikwad', phone: '9087654321',
    vehicle: 'Suzuki Access (MH-15-ST-3333)', problem: 'Puncture repair, full service',
    worker: 'W002', startDate: '2026-06-02', expectedDate: '2026-06-07',
    estimatedCost: 2500, actualCost: 2700, completedDate: '2026-06-07',
    status: 'completed', paid: 2000, paymentStatus: 'partial',
  },
  {
    id: 'C011', name: 'Dinesh Kamble', phone: '8976543210',
    vehicle: 'Bajaj Discover (MH-09-UV-4444)', problem: 'Brake system overhaul',
    worker: 'W003', startDate: '2026-06-05', expectedDate: '2026-06-10',
    estimatedCost: 3200, actualCost: 3200, completedDate: '2026-06-10',
    status: 'completed', paid: 0, paymentStatus: 'unpaid',
  },
  {
    id: 'C012', name: 'Sarika Thakur', phone: '8865432109',
    vehicle: 'Honda Dio (MH-20-WX-5555)', problem: 'Scooter body dent repair, paint work',
    worker: 'W004', startDate: '2026-06-08', expectedDate: '2026-06-15',
    estimatedCost: 4500, actualCost: 4800, completedDate: '2026-06-15',
    status: 'completed', paid: 4800, paymentStatus: 'paid',
  },
  {
    id: 'C013', name: 'Prakash Sawant', phone: '8754321098',
    vehicle: 'Royal Enfield Classic (MH-11-YZ-6666)', problem: 'Gear box issue, chain sprocket set',
    worker: 'W005', startDate: '2026-06-10', expectedDate: '2026-06-18',
    estimatedCost: 6500, actualCost: 6500, completedDate: '2026-06-17',
    status: 'completed', paid: 3500, paymentStatus: 'partial',
  },
  {
    id: 'C014', name: 'Lata Kale', phone: '8643210987',
    vehicle: 'TVS Scooty Pep (MH-04-AB-7777)', problem: 'Battery replacement, wiring issue',
    worker: 'W001', startDate: '2026-06-12', expectedDate: '2026-06-16',
    estimatedCost: 2100, actualCost: 2100, completedDate: '2026-06-16',
    status: 'completed', paid: 2100, paymentStatus: 'paid',
  },
  {
    id: 'C015', name: 'Rajesh Nair', phone: '8532109876',
    vehicle: 'Yamaha R15 (MH-16-CD-8888)', problem: 'Cooling system flush, radiator leak fix',
    worker: 'W003', startDate: '2026-06-16', expectedDate: '2026-06-22',
    estimatedCost: 5800, actualCost: 5800, completedDate: '2026-06-22',
    status: 'completed', paid: 5800, paymentStatus: 'paid',
  },
];

const initialWorkers = [
  {
    id: 'W001', name: 'Raju Kamble', role: 'Senior Mechanic', phone: '9811112222',
    specialization: 'Engine & Transmission', experience: '8 years',
    activeJobs: 0, completedThisMonth: 12, totalCompleted: 187, rating: 4.8,
    available: true,
  },
  {
    id: 'W002', name: 'Sunil Yadav', role: 'Mechanic', phone: '9822223333',
    specialization: 'Electrical & Carburetor', experience: '5 years',
    activeJobs: 0, completedThisMonth: 9, totalCompleted: 134, rating: 4.6,
    available: true,
  },
  {
    id: 'W003', name: 'Ganesh Powar', role: 'Senior Mechanic', phone: '9833334444',
    specialization: 'Body Work & Painting', experience: '10 years',
    activeJobs: 0, completedThisMonth: 8, totalCompleted: 223, rating: 4.9,
    available: true,
  },
  {
    id: 'W004', name: 'Akash Salve', role: 'Junior Mechanic', phone: '9844445555',
    specialization: 'Tyres & Brakes', experience: '2 years',
    activeJobs: 0, completedThisMonth: 6, totalCompleted: 45, rating: 4.3,
    available: true,
  },
  {
    id: 'W005', name: 'Nitin Waghmare', role: 'Mechanic', phone: '9855556666',
    specialization: 'Suspension & Fork', experience: '6 years',
    activeJobs: 0, completedThisMonth: 7, totalCompleted: 112, rating: 4.7,
    available: true,
  },
];

// Compute active jobs per worker from customer data
function enrichWorkers(workers, customers) {
  return workers.map(w => ({
    ...w,
    activeJobs: customers.filter(c => c.status === 'running' && c.worker === w.id).length,
  }));
}

// ─── Reducer ──────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_CUSTOMER':
      return {
        ...state,
        customers: [action.payload, ...state.customers],
      };

    case 'UPDATE_PROGRESS':
      return {
        ...state,
        customers: state.customers.map(c =>
          c.id === action.id ? { ...c, progress: action.progress } : c
        ),
      };

    case 'MARK_COMPLETED':
      return {
        ...state,
        customers: state.customers.map(c =>
          c.id === action.id
            ? {
                ...c,
                status: 'completed',
                progress: 100,
                completedDate: new Date().toISOString().slice(0, 10),
                actualCost: c.estimatedCost,
                paid: 0,
                paymentStatus: 'unpaid',
              }
            : c
        ),
      };

    case 'RECORD_PAYMENT':
      return {
        ...state,
        customers: state.customers.map(c => {
          if (c.id !== action.id) return c;
          const newPaid = Math.min(c.paid + action.amount, c.actualCost || c.estimatedCost);
          const total   = c.actualCost || c.estimatedCost;
          return {
            ...c,
            paid: newPaid,
            paymentStatus: newPaid >= total ? 'paid' : newPaid > 0 ? 'partial' : 'unpaid',
          };
        }),
      };

    default: return state;
  }
}

// ─── Context ───────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, {
    customers: initialCustomers,
    workers:   initialWorkers,
  });

  const enrichedWorkers = enrichWorkers(state.workers, state.customers);

  const runningCustomers   = state.customers.filter(c => c.status === 'running');
  const completedCustomers = state.customers.filter(c => c.status === 'completed');

  const totalRevenue = completedCustomers.reduce((s, c) => s + (c.paid || 0), 0);
  const totalPending = completedCustomers.reduce((s, c) => {
    const total = c.actualCost || c.estimatedCost;
    return s + (total - (c.paid || 0));
  }, 0);

  const getWorkerName = (wid) => {
    const w = state.workers.find(w => w.id === wid);
    return w ? w.name : 'Unknown';
  };

  return (
    <AppContext.Provider value={{
      customers: state.customers,
      workers: enrichedWorkers,
      rawWorkers: state.workers,
      runningCustomers,
      completedCustomers,
      totalRevenue,
      totalPending,
      getWorkerName,
      dispatch,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
