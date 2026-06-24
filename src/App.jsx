import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import NewCustomer from './pages/NewCustomer';
import RunningWork from './pages/RunningWork';
import CompletedWork from './pages/CompletedWork';
import Payments from './pages/Payments';
import Workers from './pages/Workers';
import './index.css';
import './App.css';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Sidebar />
          <div className="main-content">
            <TopBar />
            <main className="page-content">
              <Routes>
                <Route path="/"             element={<Dashboard />} />
                <Route path="/new-customer" element={<NewCustomer />} />
                <Route path="/running"      element={<RunningWork />} />
                <Route path="/completed"    element={<CompletedWork />} />
                <Route path="/payments"     element={<Payments />} />
                <Route path="/workers"      element={<Workers />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
