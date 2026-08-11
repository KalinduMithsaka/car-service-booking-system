import React from 'react';
import { useApp } from '../context/AppContext';
import { Wrench, Clock, Check, Plus, Save } from 'lucide-react';

export const ProviderServicesPage = () => {
  const { currentUser, providers, categories, toggleProviderService, updateProviderProfile } = useApp();

  const provider = providers.find((p) => p.userId === currentUser.id) || providers[0];

  const handleHoursToggle = (day) => {
    const currentSchedule = provider.openingHours[day];
    const updatedHours = {
      ...provider.openingHours,
      [day]: {
        ...currentSchedule,
        isOpen: !currentSchedule.isOpen
      }
    };
    updateProviderProfile(provider.id, { openingHours: updatedHours });
  };

  const handleHoursChange = (day, field, value) => {
    const currentSchedule = provider.openingHours[day];
    const updatedHours = {
      ...provider.openingHours,
      [day]: {
        ...currentSchedule,
        [field]: value
      }
    };
    updateProviderProfile(provider.id, { openingHours: updatedHours });
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>WORKSHOP CONFIGURATION</span>
        <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Services Catalog & Operating Hours</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Configure repair service capabilities and weekly workshop schedule for customer bookings.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Services Offered Manager */}
        <div>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Wrench className="text-amber" size={20} /> Offered Repair Services
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {categories.map((cat) => {
              const isOffered = provider.offeredServiceIds.includes(cat.id);
              return (
                <div
                  key={cat.id}
                  className="card"
                  style={{
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center',
                    borderColor: isOffered ? 'var(--accent-amber)' : 'var(--border-light)',
                    background: isOffered ? 'rgba(245, 158, 11, 0.08)' : 'var(--bg-card)'
                  }}
                >
                  <div>
                    <h4 style={{ color: '#fff', fontSize: '1rem' }}>{cat.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{cat.description}</p>
                  </div>

                  <button
                    className={`btn btn-sm ${isOffered ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => toggleProviderService(provider.id, cat.id)}
                  >
                    {isOffered ? <Check size={14} /> : <Plus size={14} />}
                    {isOffered ? 'Offered' : 'Enable'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Opening Hours Schedule */}
        <div>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock className="text-amber" size={20} /> Weekly Opening Hours
          </h2>

          <div className="card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {Object.entries(provider.openingHours).map(([day, schedule]) => (
                <div key={day} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <div style={{ width: '80px', fontWeight: '700', color: '#fff' }}>{day}</div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      className={`btn btn-sm ${schedule.isOpen ? 'btn-success' : 'btn-danger'}`}
                      style={{ padding: '2px 8px', fontSize: '0.75rem' }}
                      onClick={() => handleHoursToggle(day)}
                    >
                      {schedule.isOpen ? 'OPEN' : 'CLOSED'}
                    </button>

                    {schedule.isOpen ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                        <input
                          type="time"
                          value={schedule.open}
                          className="form-input"
                          style={{ padding: '0.2rem 0.4rem', fontSize: '0.85rem', width: '95px' }}
                          onChange={(e) => handleHoursChange(day, 'open', e.target.value)}
                        />
                        <span style={{ color: '#94a3b8' }}>to</span>
                        <input
                          type="time"
                          value={schedule.close}
                          className="form-input"
                          style={{ padding: '0.2rem 0.4rem', fontSize: '0.85rem', width: '95px' }}
                          onChange={(e) => handleHoursChange(day, 'close', e.target.value)}
                        />
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Day Off / Closed</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1rem', color: '#10b981', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Save size={14} /> Changes save automatically to system memory
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
