import { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import Dashboard from './pages/Dashboard/Dashboard';
import CreditScoring from './pages/CreditScoring/CreditScoring';
import Marketplace from './pages/Marketplace/Marketplace';
import GigEconomy from './pages/GigEconomy/GigEconomy';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import './App.css';

function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <Navbar onToggleSidebar={() => setMobileOpen(prev => !prev)} />
      <div className="app-layout">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(prev => !prev)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        <div className={`app-layout__main ${sidebarCollapsed ? 'app-layout__main--collapsed' : ''}`}>
          <div className="app-layout__content">
            <Outlet />
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
}

function AuthRedirect() {
  return <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth pages — no sidebar/navbar */}
        <Route element={<AuthRedirect />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        {/* Main app with layout */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/credit-scoring" element={<CreditScoring />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/gig-economy" element={<GigEconomy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
