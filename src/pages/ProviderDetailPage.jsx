import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Star, Calendar, ArrowLeft, Wrench, Check } from 'lucide-react';
import { AppointmentModal } from '../components/customer/AppointmentModal';

export const ProviderDetailPage = () => {
  const { id } = useParams();
  const { providers, categories } = useApp();

  const provider = providers.find((p) => p.id === id);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(null);

  if (!provider) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2>Service Provider Not Found</h2>
        <p style={{ color: '#94a3b8', margin: '1rem 0' }}>The requested workshop could not be located in our Sri Lanka directory.</p>
        <Link to="/" className="btn btn-primary">Back to Discovery</Link>
      </div>
    );
  }

  const offeredCategories = categories.filter((c) => provider.offeredServiceIds.includes(c.id));

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Workshop Search
      </Link>

      {bookingSuccessMsg && (
        <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#10b981', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ display: 'block', fontSize: '1rem' }}>✓ Appointment Booked!</strong>
            <span style={{ fontSize: '0.85rem' }}>Appointment Ref: {bookingSuccessMsg.appointmentNo} for {bookingSuccessMsg.serviceName}.</span>
          </div>
          <Link to="/customer/appointments" className="btn btn-secondary btn-sm">Track Appointment</Link>
        </div>
      )}

      {/* Provider Hero Header */}
      <div className="card" style={{ padding: '2rem', marginBottom: '2rem', background: 'radial-gradient(circle at top right, rgba(245, 158, 11, 0.12) 0%, rgba(30, 41, 59, 0.9) 60%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <span className="text-amber" style={{ fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                <MapPin size={14} style={{ display: 'inline', marginRight: '3px' }} />
                {provider.town}, Sri Lanka
              </span>
              {provider.isVerified && (
                <span className="badge-verified">
                  <ShieldCheck size={14} /> Verified Service Center
                </span>
              )}
            </div>
            <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>{provider.businessName}</h1>
            <p style={{ color: '#cbd5e1', maxWidth: '680px', fontSize: '0.95rem' }}>{provider.description}</p>
          </div>

          <div style={{ textAlign: 'right', background: 'rgba(15, 23, 42, 0.6)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'flex-end', color: '#f59e0b', fontSize: '1.4rem', fontWeight: '800' }}>
              <Star size={22} fill="#f59e0b" />
              <span>{provider.rating}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Based on {provider.reviewsCount} customer reviews</div>
            <button
              className="btn btn-primary"
              style={{ marginTop: '0.85rem', width: '100%' }}
              onClick={() => {
                setSelectedServiceId(offeredCategories[0]?.id || '');
                setShowBookingModal(true);
              }}
            >
              <Calendar size={16} /> Request Appointment
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Left Column: Offered Services Catalog */}
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Offered Vehicle Services</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {offeredCategories.map((cat) => (
              <div key={cat.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.3rem', color: '#fff' }}>{cat.name}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{cat.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', fontSize: '0.8rem', color: '#10b981' }}>
                    <Check size={14} /> Certified Technicians Available
                  </div>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedServiceId(cat.id);
                    setShowBookingModal(true);
                  }}
                >
                  Select & Book
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Workshop Operating Hours & Contact Details */}
        <div>
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
              <Clock size={16} className="text-amber" style={{ display: 'inline', marginRight: '6px' }} />
              Opening Hours
            </h3>
            <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse' }}>
              <tbody>
                {Object.entries(provider.openingHours).map(([day, schedule]) => (
                  <tr key={day} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', height: '32px' }}>
                    <td style={{ fontWeight: '600', color: '#cbd5e1' }}>{day}</td>
                    <td style={{ textAlign: 'right', color: schedule.isOpen ? '#10b981' : '#ef4444' }}>
                      {schedule.isOpen ? `${schedule.open} - ${schedule.close}` : 'Closed'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
              Contact & Location
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin size={18} className="text-amber" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#fff', display: 'block' }}>Address</strong>
                  <span style={{ color: '#94a3b8' }}>{provider.address}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone size={18} className="text-amber" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#fff', display: 'block' }}>Phone</strong>
                  <span style={{ color: '#f59e0b' }}>{provider.phone}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Mail size={18} className="text-amber" style={{ flexShrink: 0 }} />
                <div>
                  <strong style={{ color: '#fff', display: 'block' }}>Email</strong>
                  <span style={{ color: '#94a3b8' }}>{provider.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBookingModal && (
        <AppointmentModal
          provider={provider}
          selectedServiceId={selectedServiceId}
          onClose={() => setShowBookingModal(false)}
          onSuccess={(appt) => setBookingSuccessMsg(appt)}
        />
      )}
    </div>
  );
};
