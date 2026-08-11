import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Car, Search, Calendar, ShieldCheck, Wrench, User, LogOut, LayoutDashboard, ListFilter } from 'lucide-react';

export const Navbar = () => {
  const { currentUser, switchDemoRole } = useApp();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <Car size={28} className="text-amber" />
          <span>AutoLink</span>
          <span className="badge-lk">LK</span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              <Search size={16} />
              <span>Discover Services</span>
            </Link>
          </li>

          {currentUser.role === 'CUSTOMER' && (
            <>
              <li>
                <Link to="/customer/dashboard" className={`nav-link ${isActive('/customer/dashboard') ? 'active' : ''}`}>
                  <LayoutDashboard size={16} />
                  <span>My Overview</span>
                </Link>
              </li>
              <li>
                <Link to="/customer/vehicles" className={`nav-link ${isActive('/customer/vehicles') ? 'active' : ''}`}>
                  <Car size={16} />
                  <span>My Vehicles</span>
                </Link>
              </li>
              <li>
                <Link to="/customer/appointments" className={`nav-link ${isActive('/customer/appointments') ? 'active' : ''}`}>
                  <Calendar size={16} />
                  <span>My Appointments</span>
                </Link>
              </li>
            </>
          )}

          {currentUser.role === 'PROVIDER' && (
            <>
              <li>
                <Link to="/provider/dashboard" className={`nav-link ${isActive('/provider/dashboard') ? 'active' : ''}`}>
                  <LayoutDashboard size={16} />
                  <span>Provider Hub</span>
                </Link>
              </li>
              <li>
                <Link to="/provider/requests" className={`nav-link ${isActive('/provider/requests') ? 'active' : ''}`}>
                  <Calendar size={16} />
                  <span>Appointment Requests</span>
                </Link>
              </li>
              <li>
                <Link to="/provider/services" className={`nav-link ${isActive('/provider/services') ? 'active' : ''}`}>
                  <Wrench size={16} />
                  <span>Services & Hours</span>
                </Link>
              </li>
            </>
          )}

          {currentUser.role === 'ADMIN' && (
            <>
              <li>
                <Link to="/admin/dashboard" className={`nav-link ${isActive('/admin/dashboard') ? 'active' : ''}`}>
                  <LayoutDashboard size={16} />
                  <span>Admin Dashboard</span>
                </Link>
              </li>
              <li>
                <Link to="/admin/providers" className={`nav-link ${isActive('/admin/providers') ? 'active' : ''}`}>
                  <ShieldCheck size={16} />
                  <span>Verify Providers</span>
                </Link>
              </li>
              <li>
                <Link to="/admin/categories" className={`nav-link ${isActive('/admin/categories') ? 'active' : ''}`}>
                  <ListFilter size={16} />
                  <span>Categories</span>
                </Link>
              </li>
            </>
          )}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right', fontSize: '0.85rem' }}>
            <div style={{ fontWeight: '600', color: '#fff' }}>{currentUser.name}</div>
            <div style={{ color: '#f59e0b', fontSize: '0.75rem', fontWeight: '700' }}>
              {currentUser.role}
            </div>
          </div>
          <button
            className="btn btn-secondary btn-sm"
            title="Switch Demo Account"
            onClick={() => {
              if (currentUser.role === 'CUSTOMER') switchDemoRole('provider');
              else if (currentUser.role === 'PROVIDER') switchDemoRole('admin');
              else switchDemoRole('customer');
            }}
          >
            <User size={14} />
            Switch
          </button>
        </div>
      </div>
    </nav>
  );
};
