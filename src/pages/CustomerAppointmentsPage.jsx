import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Clock, MapPin, Phone, AlertCircle, CheckCircle, RefreshCw, XCircle } from 'lucide-react';

export const CustomerAppointmentsPage = () => {
  const { currentUser, appointments } = useApp();

  const [activeTab, setActiveTab] = useState('ALL');

  const customerAppts = appointments.filter((a) => a.customerId === currentUser.id);

  const filteredAppts = customerAppts.filter((a) => {
    if (activeTab === 'ALL') return true;
    return a.status === activeTab;
  });

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>APPOINTMENT TRACKER</span>
        <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>My Appointment Requests</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Track real-time workshop responses, accepted slots, and service completions.</p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)' }}>
        {['ALL', 'PENDING', 'ACCEPTED', 'RESCHEDULED', 'COMPLETED', 'REJECTED'].map((tab) => {
          const count = tab === 'ALL' ? customerAppts.length : customerAppts.filter((a) => a.status === tab).length;
          return (
            <button
              key={tab}
              className={`role-pill ${activeTab === tab ? 'active' : ''}`}
              style={{ fontSize: '0.85rem', padding: '0.4rem 1rem' }}
              onClick={() => setActiveTab(tab)}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Appointments Timeline Cards */}
      {filteredAppts.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredAppts.map((appt) => (
            <div key={appt.id} className="card" style={{ padding: '1.5rem', background: 'var(--bg-surface)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                    <span className={`status-pill status-${appt.status.toLowerCase()}`}>
                      {appt.status}
                    </span>
                    <span style={{ color: '#f59e0b', fontWeight: '700', fontSize: '0.85rem' }}>{appt.appointmentNo}</span>
                    <span style={{ color: '#64748b', fontSize: '0.8rem' }}>• Created on {new Date(appt.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>{appt.serviceName}</h3>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>WORKSHOP LOCATION</div>
                  <div style={{ fontWeight: '700', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                    <MapPin size={14} /> {appt.providerTown}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', background: '#0f172a', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: '10px', marginBottom: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>SERVICE PROVIDER</span>
                  <strong style={{ color: '#fff', fontSize: '0.95rem' }}>{appt.providerName}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>SELECTED VEHICLE</span>
                  <strong style={{ color: '#f59e0b', fontSize: '0.95rem' }}>{appt.vehicleDetails}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>REQUESTED TIME SLOT</span>
                  <strong style={{ color: '#10b981', fontSize: '0.95rem' }}>{appt.requestedDate} @ {appt.requestedTime}</strong>
                </div>
              </div>

              {/* Status Specific Banners */}
              {appt.status === 'RESCHEDULED' && (
                <div style={{ background: 'rgba(59, 130, 246, 0.15)', border: '1px solid rgba(59, 130, 246, 0.4)', padding: '0.85rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <RefreshCw size={18} className="text-blue" />
                  <div>
                    <strong style={{ color: '#60a5fa', display: 'block', fontSize: '0.9rem' }}>Provider Proposed New Time Slot:</strong>
                    <span style={{ color: '#fff', fontWeight: '700' }}>{appt.rescheduledDate} @ {appt.rescheduledTime}</span>
                    {appt.statusReason && <span style={{ color: '#94a3b8', display: 'block', fontSize: '0.8rem', marginTop: '2px' }}>Note: "{appt.statusReason}"</span>}
                  </div>
                </div>
              )}

              {appt.status === 'REJECTED' && appt.statusReason && (
                <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', padding: '0.85rem', borderRadius: '8px', marginBottom: '1rem', color: '#ef4444', fontSize: '0.85rem' }}>
                  <strong>Reason for Rejection:</strong> "{appt.statusReason}"
                </div>
              )}

              {appt.notes && (
                <div style={{ fontSize: '0.85rem', color: '#cbd5e1', fontStyle: 'italic' }}>
                  Customer Notes: "{appt.notes}"
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Calendar size={40} className="text-amber" style={{ marginBottom: '1rem', opacity: 0.6 }} />
          <h3>No Appointments Found</h3>
          <p style={{ color: '#94a3b8' }}>There are no appointments under the "{activeTab}" filter tag.</p>
        </div>
      )}
    </div>
  );
};
