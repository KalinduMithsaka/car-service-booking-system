import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Wrench, Calendar, Clock, CheckCircle, AlertTriangle, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { ActionModal } from '../components/provider/ActionModal';

export const ProviderDashboard = () => {
  const { currentUser, providers, appointments } = useApp();

  // Find provider matching currentUser
  const provider = providers.find((p) => p.userId === currentUser.id) || providers[0];
  const providerAppts = appointments.filter((a) => a.providerId === provider.id);

  const pendingRequests = providerAppts.filter((a) => a.status === 'PENDING');
  const acceptedRequests = providerAppts.filter((a) => a.status === 'ACCEPTED' || a.status === 'RESCHEDULED');
  const completedRequests = providerAppts.filter((a) => a.status === 'COMPLETED');

  const [selectedApptForAction, setSelectedApptForAction] = useState(null);

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      {/* Header Banner */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
              <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>SERVICE PROVIDER PORTAL</span>
              {provider.isVerified && (
                <span className="badge-verified">
                  <ShieldCheck size={14} /> Verified Workshop
                </span>
              )}
            </div>
            <h1 style={{ fontSize: '2rem' }}>{provider.businessName}</h1>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={14} className="text-amber" /> {provider.address} ({provider.town}, Sri Lanka)
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/provider/services" className="btn btn-secondary btn-sm">
              <Wrench size={14} /> Manage Catalog & Hours
            </Link>
            <Link to="/provider/requests" className="btn btn-primary btn-sm">
              <Calendar size={14} /> View All Requests
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>INCOMING PENDING REQUESTS</span>
            <Clock size={20} style={{ color: '#f59e0b' }} />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#f59e0b' }}>{pendingRequests.length}</div>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Requires your Accept / Reschedule / Reject action</span>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>CONFIRMED BOOKINGS</span>
            <CheckCircle size={20} style={{ color: '#10b981' }} />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#10b981' }}>{acceptedRequests.length}</div>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Ready for service execution</span>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>COMPLETED SERVICES</span>
            <Wrench size={20} style={{ color: '#8b5cf6' }} />
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#8b5cf6' }}>{completedRequests.length}</div>
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Successfully serviced vehicles</span>
        </div>
      </div>

      {/* Action Required Requests Section */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.4rem' }}>Pending Customer Requests</h2>
          <Link to="/provider/requests" style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '600' }}>
            Manage All Requests <ArrowRight size={14} style={{ display: 'inline', marginLeft: 2 }} />
          </Link>
        </div>

        {pendingRequests.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {pendingRequests.map((appt) => (
              <div key={appt.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderLeft: '4px solid #f59e0b' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.3rem' }}>
                    <span className="status-pill status-pending">PENDING ACTION</span>
                    <span style={{ color: '#f59e0b', fontWeight: '700', fontSize: '0.85rem' }}>{appt.appointmentNo}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>{appt.serviceName}</h3>
                  <p style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
                    Customer: <strong style={{ color: '#fff' }}>{appt.customerName}</strong> ({appt.customerPhone})
                  </p>
                  <div style={{ fontSize: '0.82rem', color: '#60a5fa', marginTop: '0.2rem' }}>
                    Vehicle: {appt.vehicleDetails} • Slot Requested: <strong>{appt.requestedDate} @ {appt.requestedTime}</strong>
                  </div>
                </div>

                <div>
                  <button className="btn btn-primary btn-sm" onClick={() => setSelectedApptForAction(appt)}>
                    Take Action (Accept/Reschedule)
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <CheckCircle size={36} style={{ color: '#10b981', marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem' }}>All Caught Up!</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No pending requests waiting for provider approval right now.</p>
          </div>
        )}
      </div>

      {selectedApptForAction && (
        <ActionModal
          appointment={selectedApptForAction}
          onClose={() => setSelectedApptForAction(null)}
        />
      )}
    </div>
  );
};
