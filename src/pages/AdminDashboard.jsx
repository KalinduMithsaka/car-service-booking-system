import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Shield, ShieldCheck, Wrench, Users, Calendar, AlertCircle, ArrowRight } from 'lucide-react';

export const AdminDashboard = () => {
  const { providers, categories, appointments, vehicles } = useApp();

  const verifiedCount = providers.filter((p) => p.isVerified).length;
  const unverifiedCount = providers.filter((p) => !p.isVerified).length;

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>ADMIN MANAGEMENT PORTAL</span>
            <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>System Overview & Control Center</h1>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Monitor vehicle service providers across Sri Lanka, manage verification status, and audit appointments.</p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/admin/providers" className="btn btn-primary btn-sm">
              <ShieldCheck size={14} /> Verification Queue ({unverifiedCount})
            </Link>
          </div>
        </div>
      </div>

      {/* Metric Widgets Grid */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>TOTAL PROVIDERS</span>
            <Wrench size={18} className="text-amber" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff' }}>{providers.length}</div>
          <div style={{ fontSize: '0.78rem', color: '#10b981', marginTop: '0.3rem' }}>
            {verifiedCount} Verified • {unverifiedCount} Unverified
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>VERIFICATION PENDING</span>
            <AlertCircle size={18} style={{ color: '#f59e0b' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#f59e0b' }}>{unverifiedCount}</div>
          <Link to="/admin/providers" style={{ fontSize: '0.78rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '0.3rem' }}>
            Review Queue <ArrowRight size={12} />
          </Link>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>SYSTEM APPOINTMENTS</span>
            <Calendar size={18} style={{ color: '#60a5fa' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#60a5fa' }}>{appointments.length}</div>
          <Link to="/admin/appointments" style={{ fontSize: '0.78rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '0.3rem' }}>
            Audit Log <ArrowRight size={12} />
          </Link>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>SERVICE CATEGORIES</span>
            <Users size={18} style={{ color: '#8b5cf6' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#8b5cf6' }}>{categories.length}</div>
          <Link to="/admin/categories" style={{ fontSize: '0.78rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '0.3rem' }}>
            Manage Categories <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="grid-3">
        <Link to="/admin/providers" className="card card-hover" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <ShieldCheck size={24} className="text-amber" />
            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Service Provider Verification</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Approve or revoke verification badges for workshops registered across Sri Lankan towns.
          </p>
        </Link>

        <Link to="/admin/categories" className="card card-hover" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <Wrench size={24} className="text-amber" />
            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Service Categories</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Manage automotive repair category definitions (Brake Repair, Tune-up, Hybrid Care, AC Repair).
          </p>
        </Link>

        <Link to="/admin/appointments" className="card card-hover" style={{ textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <Calendar size={24} className="text-amber" />
            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Global Appointment Monitor</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            Monitor appointment bookings and status changes between customers and workshops.
          </p>
        </Link>
      </div>
    </div>
  );
};
