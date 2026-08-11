import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, ShieldAlert, MapPin, Phone, Mail, Check, X, Star } from 'lucide-react';

export const AdminProvidersPage = () => {
  const { providers, toggleProviderVerification } = useApp();

  const [filter, setFilter] = useState('ALL');

  const filteredProviders = providers.filter((p) => {
    if (filter === 'VERIFIED') return p.isVerified;
    if (filter === 'UNVERIFIED') return !p.isVerified;
    return true;
  });

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>ADMIN GOVERNANCE</span>
        <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Service Provider Verification Portal</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Verify workshop credentials to award the official AutoLink LK verification badge.</p>
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <button
          className={`role-pill ${filter === 'ALL' ? 'active' : ''}`}
          onClick={() => setFilter('ALL')}
        >
          All Providers ({providers.length})
        </button>
        <button
          className={`role-pill ${filter === 'UNVERIFIED' ? 'active' : ''}`}
          onClick={() => setFilter('UNVERIFIED')}
        >
          Unverified Queue ({providers.filter((p) => !p.isVerified).length})
        </button>
        <button
          className={`role-pill ${filter === 'VERIFIED' ? 'active' : ''}`}
          onClick={() => setFilter('VERIFIED')}
        >
          Verified ({providers.filter((p) => p.isVerified).length})
        </button>
      </div>

      {/* Provider Verification Cards Grid */}
      <div className="grid-3">
        {filteredProviders.map((provider) => (
          <div key={provider.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderColor: provider.isVerified ? 'rgba(59, 130, 246, 0.4)' : 'rgba(245, 158, 11, 0.4)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ color: '#f59e0b', fontSize: '0.75rem', fontWeight: '700' }}>
                  <MapPin size={12} style={{ display: 'inline', marginRight: 2 }} />
                  {provider.town}
                </span>
                {provider.isVerified ? (
                  <span className="badge-verified">
                    <ShieldCheck size={14} /> Verified
                  </span>
                ) : (
                  <span style={{ color: '#f59e0b', background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '2px 8px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '700' }}>
                    Pending Verification
                  </span>
                )}
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: '#fff' }}>{provider.businessName}</h3>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {provider.description}
              </p>

              <div style={{ fontSize: '0.82rem', color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '1.25rem', background: '#0f172a', padding: '0.75rem', borderRadius: '8px' }}>
                <div><strong style={{ color: '#94a3b8' }}>Phone:</strong> {provider.phone}</div>
                <div><strong style={{ color: '#94a3b8' }}>Email:</strong> {provider.email}</div>
                <div><strong style={{ color: '#94a3b8' }}>Address:</strong> {provider.address}</div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Status: {provider.isVerified ? 'Public Badge On' : 'Unverified'}
              </span>

              <button
                className={`btn btn-sm ${provider.isVerified ? 'btn-danger' : 'btn-success'}`}
                onClick={() => toggleProviderVerification(provider.id)}
              >
                {provider.isVerified ? (
                  <>
                    <X size={14} /> Revoke Verification
                  </>
                ) : (
                  <>
                    <Check size={14} /> Approve Verification
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
