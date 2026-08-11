import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Car, Calendar, Search, Plus, Clock, CheckCircle, ArrowRight } from 'lucide-react';

export const CustomerDashboard = () => {
  const { currentUser, vehicles, appointments } = useApp();

  // Filter appointments for current customer
  const customerAppts = appointments.filter((a) => a.customerId === currentUser.id);
  const pendingCount = customerAppts.filter((a) => a.status === 'PENDING').length;
  const acceptedCount = customerAppts.filter((a) => a.status === 'ACCEPTED' || a.status === 'RESCHEDULED').length;

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>CUSTOMER PORTAL</span>
            <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Welcome back, {currentUser.name}!</h1>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Manage your vehicles and track repair appointment requests in real-time.</p>
          </div>
          <Link to="/" className="btn btn-primary">
            <Search size={16} /> Discover Service Centers
          </Link>
        </div>
      </div>

      {/* Stats Metric Widgets */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>REGISTERED VEHICLES</span>
            <Car size={20} className="text-amber" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff' }}>{vehicles.length}</div>
          <Link to="/customer/vehicles" style={{ fontSize: '0.8rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.5rem' }}>
            Manage Vehicles <ArrowRight size={12} />
          </Link>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>CONFIRMED APPOINTMENTS</span>
            <CheckCircle size={20} style={{ color: '#10b981' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#10b981' }}>{acceptedCount}</div>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Accepted / Scheduled</span>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>PENDING REQUESTS</span>
            <Clock size={20} style={{ color: '#f59e0b' }} />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#f59e0b' }}>{pendingCount}</div>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Awaiting workshop response</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Active Appointments Table / List */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.3rem' }}>Recent Appointment Requests</h2>
            <Link to="/customer/appointments" style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '600' }}>
              View All ({customerAppts.length})
            </Link>
          </div>

          {customerAppts.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {customerAppts.slice(0, 3).map((appt) => (
                <div key={appt.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.3rem' }}>
                      <span className={`status-pill status-${appt.status.toLowerCase()}`}>
                        {appt.status}
                      </span>
                      <span style={{ color: '#f59e0b', fontSize: '0.8rem', fontWeight: '700' }}>{appt.appointmentNo}</span>
                    </div>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff' }}>{appt.serviceName}</h4>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                      Workshop: <strong style={{ color: '#cbd5e1' }}>{appt.providerName}</strong> ({appt.providerTown})
                    </p>
                    <div style={{ fontSize: '0.8rem', color: '#60a5fa', marginTop: '0.2rem' }}>
                      Vehicle: {appt.vehicleDetails} • Slot: {appt.requestedDate} @ {appt.requestedTime}
                    </div>
                  </div>

                  <div>
                    <Link to="/customer/appointments" className="btn btn-secondary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
              <p style={{ color: '#94a3b8' }}>No appointment requests submitted yet.</p>
              <Link to="/" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>Book Your First Service</Link>
            </div>
          )}
        </div>

        {/* My Registered Vehicles Widget */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.3rem' }}>My Garage</h2>
            <Link to="/customer/vehicles" style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '2px' }}>
              <Plus size={14} /> Add
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {vehicles.map((v) => (
              <div key={v.id} className="card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '800' }}>
                    {v.regNumber}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#60a5fa', background: 'rgba(59, 130, 246, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                    {v.fuelType}
                  </span>
                </div>
                <div style={{ fontWeight: '700', color: '#fff', fontSize: '1rem' }}>{v.make} {v.model}</div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Model Year: {v.year}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
