import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Wrench, ShieldCheck, Star, Calendar, Clock, Disc, Cpu, Zap, BatteryCharging, Wind, Maximize2, Sparkles, Settings } from 'lucide-react';
import { AppointmentModal } from '../components/customer/AppointmentModal';

// Icon mapper for categories
const ICON_MAP = {
  Disc,
  Cpu,
  Zap,
  BatteryCharging,
  Wind,
  Maximize2,
  Sparkles,
  Settings
};

export const HomePage = () => {
  const { towns, categories, providers, searchFilter, setSearchFilter } = useApp();

  const [selectedLocation, setSelectedLocation] = useState(searchFilter.location || '');
  const [selectedServiceId, setSelectedServiceId] = useState(searchFilter.serviceId || '');
  const [activeBookingProvider, setActiveBookingProvider] = useState(null);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(null);

  // Filter Providers based on Location AND/OR Service
  const filteredProviders = providers.filter((p) => {
    const matchesLocation = selectedLocation ? p.town.toLowerCase() === selectedLocation.toLowerCase() : true;
    const matchesService = selectedServiceId ? p.offeredServiceIds.includes(selectedServiceId) : true;
    return matchesLocation && matchesService;
  });

  const handleSearchReset = () => {
    setSelectedLocation('');
    setSelectedServiceId('');
    setSearchFilter({ location: '', serviceId: '' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '700', marginBottom: '1.25rem' }}>
            <MapPin size={14} /> Sri Lanka Location & Service Based Vehicle Discovery
          </div>

          <h1 className="hero-title">
            Find Top Repair Workshops In <span className="text-amber">Your Town</span>
          </h1>
          <p className="hero-subtitle">
            Search vehicle service centers across Kaduwela, Colombo, Gampaha and beyond. Select your exact repair service and book appointments directly.
          </p>

          {/* Interactive Search Engine Box */}
          <div className="search-box">
            <div>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8' }}>
                <MapPin size={15} className="text-amber" /> Town / Location
              </label>
              <select
                className="form-select"
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  setSearchFilter({ ...searchFilter, location: e.target.value });
                }}
              >
                <option value="">All Towns in Sri Lanka</option>
                {towns.map((town) => (
                  <option key={town} value={town}>
                    {town}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8' }}>
                <Wrench size={15} className="text-amber" /> Required Service
              </label>
              <select
                className="form-select"
                value={selectedServiceId}
                onChange={(e) => {
                  setSelectedServiceId(e.target.value);
                  setSearchFilter({ ...searchFilter, serviceId: e.target.value });
                }}
              >
                <option value="">All Service Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
              <button
                className="btn btn-primary"
                style={{ width: '100%', height: '44px' }}
                onClick={() => {
                  setSearchFilter({ location: selectedLocation, serviceId: selectedServiceId });
                }}
              >
                <Search size={18} /> Search Workshops
              </button>
              {(selectedLocation || selectedServiceId) && (
                <button
                  className="btn btn-secondary"
                  style={{ height: '44px' }}
                  onClick={handleSearchReset}
                  title="Reset Filter"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Results Section */}
      <section className="container" style={{ padding: '2rem 1.5rem' }}>
        {bookingSuccessMsg && (
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#10b981', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '1rem' }}>✓ Appointment Request Sent Successfully!</strong>
              <span style={{ fontSize: '0.85rem' }}>Appointment Ref: {bookingSuccessMsg.appointmentNo} at {bookingSuccessMsg.providerName}. Track it in your Customer Dashboard.</span>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setBookingSuccessMsg(null)}>Dismiss</button>
          </div>
        )}

        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem' }}>Available Service Providers</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
              Showing {filteredProviders.length} workshop{filteredProviders.length !== 1 ? 's' : ''}
              {selectedLocation ? ` in ${selectedLocation}` : ''}
              {selectedServiceId ? ` offering ${categories.find(c => c.id === selectedServiceId)?.name}` : ''}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge-verified">
              <ShieldCheck size={14} /> Verified Workshop Filter Enabled
            </span>
          </div>
        </div>

        {/* Results Grid */}
        {filteredProviders.length > 0 ? (
          <div className="grid-3">
            {filteredProviders.map((provider) => (
              <div key={provider.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <span style={{ color: '#f59e0b', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        <MapPin size={12} style={{ display: 'inline', marginRight: '3px' }} />
                        {provider.town}
                      </span>
                      <h3 style={{ fontSize: '1.2rem', marginTop: '2px' }}>{provider.businessName}</h3>
                    </div>
                    {provider.isVerified ? (
                      <span className="badge-verified" title="Verified Sri Lanka Service Provider">
                        <ShieldCheck size={14} /> Verified
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8', border: '1px solid #475569', padding: '2px 6px', borderRadius: '999px' }}>
                        Unverified
                      </span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {provider.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#f59e0b', fontWeight: '700' }}>
                      <Star size={15} fill="#f59e0b" />
                      <span>{provider.rating}</span>
                    </div>
                    <span style={{ color: '#64748b' }}>({provider.reviewsCount} reviews)</span>
                    <span style={{ color: '#64748b' }}>•</span>
                    <span style={{ color: provider.openingHours.Mon.isOpen ? '#10b981' : '#ef4444', fontWeight: '600' }}>
                      <Clock size={13} style={{ display: 'inline', marginRight: 3 }} />
                      {provider.openingHours.Mon.isOpen ? 'Open Today' : 'Closed'}
                    </span>
                  </div>

                  {/* Service Pills offered */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600', marginBottom: '0.4rem' }}>OFFERED SERVICES:</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {provider.offeredServiceIds.slice(0, 4).map((catId) => {
                        const cat = categories.find((c) => c.id === catId);
                        const isMatch = catId === selectedServiceId;
                        return cat ? (
                          <span
                            key={catId}
                            style={{
                              background: isMatch ? 'rgba(245, 158, 11, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                              color: isMatch ? '#f59e0b' : '#cbd5e1',
                              border: isMatch ? '1px solid #f59e0b' : '1px solid rgba(255, 255, 255, 0.1)',
                              fontSize: '0.75rem',
                              padding: '2px 8px',
                              borderRadius: '6px',
                              fontWeight: isMatch ? '700' : '400'
                            }}
                          >
                            {cat.name}
                          </span>
                        ) : null;
                      })}
                      {provider.offeredServiceIds.length > 4 && (
                        <span style={{ fontSize: '0.75rem', color: '#64748b', alignSelf: 'center' }}>
                          +{provider.offeredServiceIds.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                  <Link to={`/provider/${provider.id}`} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                    View Profile
                  </Link>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => setActiveBookingProvider(provider)}
                  >
                    <Calendar size={14} /> Book Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 1.5rem', background: 'var(--bg-surface)', borderRadius: '16px', border: 'var(--glass-border)' }}>
            <Wrench size={48} className="text-amber" style={{ marginBottom: '1rem', opacity: 0.8 }} />
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>No Workshops Found Matching Criteria</h3>
            <p style={{ color: '#94a3b8', maxWidth: '450px', margin: '0 auto 1.5rem' }}>
              We couldn't find workshops in <strong>{selectedLocation || 'selected area'}</strong> offering that exact service category. Try resetting the filters.
            </p>
            <button className="btn btn-secondary" onClick={handleSearchReset}>
              Reset Location & Service Filters
            </button>
          </div>
        )}
      </section>

      {/* Service Categories Browser Section */}
      <section className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>Browse Sri Lanka Automotive Repair Categories</h2>
        <div className="grid-4">
          {categories.map((cat) => {
            const IconComp = ICON_MAP[cat.icon] || Wrench;
            const isSelected = selectedServiceId === cat.id;
            return (
              <div
                key={cat.id}
                className="card card-hover"
                style={{
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent-amber)' : undefined,
                  background: isSelected ? 'rgba(245, 158, 11, 0.1)' : undefined
                }}
                onClick={() => {
                  setSelectedServiceId(cat.id);
                  setSearchFilter({ ...searchFilter, serviceId: cat.id });
                }}
              >
                <div style={{ color: 'var(--accent-amber)', marginBottom: '0.75rem' }}>
                  <IconComp size={28} />
                </div>
                <h4 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>{cat.name}</h4>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{cat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Appointment Modal Trigger */}
      {activeBookingProvider && (
        <AppointmentModal
          provider={activeBookingProvider}
          selectedServiceId={selectedServiceId}
          onClose={() => setActiveBookingProvider(null)}
          onSuccess={(appt) => setBookingSuccessMsg(appt)}
        />
      )}
    </div>
  );
};
