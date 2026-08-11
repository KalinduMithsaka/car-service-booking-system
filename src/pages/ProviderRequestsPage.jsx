import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Phone, Car, MapPin, CheckCircle, RefreshCw, AlertTriangle, Clock } from 'lucide-react';
import { ActionModal } from '../components/provider/ActionModal';

export const ProviderRequestsPage = () => {
  const { currentUser, providers, appointments } = useApp();

  const provider = providers.find((p) => p.userId === currentUser.id) || providers[0];
  const providerAppts = appointments.filter((a) => a.providerId === provider.id);

  const [activeTab, setActiveTab] = useState('ALL');
  const [selectedApptForAction, setSelectedApptForAction] = useState(null);

  const filteredAppts = providerAppts.filter((a) => {
    if (activeTab === 'ALL') return true;
    return a.status === activeTab;
  });

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>REQUEST MANAGEMENT</span>
        <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Customer Appointment Requests</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Accept, reschedule, reject, or mark repair appointments completed for {provider.businessName}.</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)' }}>
        {['ALL', 'PENDING', 'ACCEPTED', 'RESCHEDULED', 'COMPLETED', 'REJECTED'].map((tab) => {
          const count = tab === 'ALL' ? providerAppts.length : providerAppts.filter((a) => a.status === tab).length;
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

      {/* Requests List */}
      {filteredAppts.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredAppts.map((appt) => (
            <div key={appt.id} className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                    <span className={`status-pill status-${appt.status.toLowerCase()}`}>
                      {appt.status}
                    </span>
                    <span style={{ color: '#f59e0b', fontWeight: '700', fontSize: '0.85rem' }}>{appt.appointmentNo}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', color: '#fff' }}>{appt.serviceName}</h3>
                </div>

                <div>
                  <button className="btn btn-primary btn-sm" onClick={() => setSelectedApptForAction(appt)}>
                    Manage Request
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', background: '#0f172a', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: '10px', fontSize: '0.88rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>CUSTOMER NAME</span>
                  <strong style={{ color: '#fff' }}>{appt.customerName}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>PHONE NUMBER</span>
                  <strong style={{ color: '#f59e0b' }}>{appt.customerPhone}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>VEHICLE DETAILS</span>
                  <strong style={{ color: '#fff' }}>{appt.vehicleDetails}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>REQUESTED SLOT</span>
                  <strong style={{ color: '#10b981' }}>{appt.requestedDate} @ {appt.requestedTime}</strong>
                </div>
              </div>

              {appt.notes && (
                <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: '#cbd5e1', fontStyle: 'italic' }}>
                  Customer Note: "{appt.notes}"
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Calendar size={40} className="text-amber" style={{ marginBottom: '1rem', opacity: 0.6 }} />
          <h3>No Requests Found</h3>
          <p style={{ color: '#94a3b8' }}>There are no appointment requests matching tab filter "{activeTab}".</p>
        </div>
      )}

      {selectedApptForAction && (
        <ActionModal
          appointment={selectedApptForAction}
          onClose={() => setSelectedApptForAction(null)}
        />
      )}
    </div>
  );
};
