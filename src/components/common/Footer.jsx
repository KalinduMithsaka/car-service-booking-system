import React from 'react';
import { Link } from 'react-router-dom';
import { Car, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { SRI_LANKA_TOWNS } from '../../data/mockData';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="brand-logo" style={{ marginBottom: '1rem' }}>
              <Car size={26} className="text-amber" />
              <span>AutoLink</span>
              <span className="badge-lk">LK</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '340px', marginBottom: '1rem' }}>
              Connecting Sri Lankan vehicle owners with verified automotive repair workshops and service centers based on exact location and repair requirements.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#60a5fa', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} />
              <span>University Information Systems MIS Demonstration</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#fff' }}>Popular Locations</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
              {SRI_LANKA_TOWNS.slice(0, 5).map((town) => (
                <li key={town}>
                  <span style={{ color: '#94a3b8' }}>• Service Centers in {town}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#fff' }}>Core Portals</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <li><Link to="/" style={{ color: '#94a3b8' }}>Vehicle Service Discovery</Link></li>
              <li><Link to="/customer/dashboard" style={{ color: '#94a3b8' }}>Customer Portal</Link></li>
              <li><Link to="/provider/dashboard" style={{ color: '#94a3b8' }}>Service Provider Hub</Link></li>
              <li><Link to="/admin/dashboard" style={{ color: '#94a3b8' }}>Admin Management Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#fff' }}>Support & Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={15} className="text-amber" />
                <span>Kaduwela & Colombo, Sri Lanka</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={15} className="text-amber" />
                <span>+94 11 200 8899</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={15} className="text-amber" />
                <span>support@autolink.lk</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#64748b' }}>
          <div>© {new Date().getFullYear()} AutoLink LK. All Rights Reserved.</div>
          <div>Location + Service Vehicle Discovery System</div>
        </div>
      </div>
    </footer>
  );
};
