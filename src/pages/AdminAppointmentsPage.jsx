import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, MapPin, Search } from 'lucide-react';

export const AdminAppointmentsPage = () => {
  const { appointments } = useApp();
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAppts = appointments.filter((a) => {
    const matchesStatus = filterStatus === 'ALL' || a.status === filterStatus;
    const matchesSearch =
      a.appointmentNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.providerTown.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>SYSTEM AUDIT</span>
        <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Global Appointment Monitor</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Real-time overview of all service booking activity across Sri Lanka.</p>
      </div>

      {/* Search & Status Filter Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Search by Ref No, Customer Name, Provider, or Town..."
            className="form-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="form-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="ALL">All Statuses ({appointments.length})</option>
          <option value="PENDING">PENDING</option>
          <option value="ACCEPTED">ACCEPTED</option>
          <option value="RESCHEDULED">RESCHEDULED</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="REJECTED">REJECTED</option>
        </select>
      </div>

      {/* Table Audit */}
      <div className="card" style={{ overflowX: 'auto', padding: '1rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)', color: '#94a3b8' }}>
              <th style={{ padding: '0.75rem' }}>REF NO</th>
              <th style={{ padding: '0.75rem' }}>CUSTOMER</th>
              <th style={{ padding: '0.75rem' }}>VEHICLE</th>
              <th style={{ padding: '0.75rem' }}>WORKSHOP & LOCATION</th>
              <th style={{ padding: '0.75rem' }}>SERVICE</th>
              <th style={{ padding: '0.75rem' }}>SLOT</th>
              <th style={{ padding: '0.75rem' }}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppts.map((a) => (
              <tr key={a.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', height: '54px' }}>
                <td style={{ padding: '0.75rem', fontWeight: '700', color: '#f59e0b' }}>{a.appointmentNo}</td>
                <td style={{ padding: '0.75rem', color: '#fff' }}>
                  {a.customerName}
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{a.customerPhone}</div>
                </td>
                <td style={{ padding: '0.75rem', color: '#cbd5e1' }}>{a.vehicleDetails}</td>
                <td style={{ padding: '0.75rem', color: '#fff' }}>
                  {a.providerName}
                  <div style={{ fontSize: '0.75rem', color: '#60a5fa' }}>{a.providerTown}</div>
                </td>
                <td style={{ padding: '0.75rem', color: '#cbd5e1' }}>{a.serviceName}</td>
                <td style={{ padding: '0.75rem', color: '#cbd5e1', fontSize: '0.8rem' }}>{a.requestedDate} @ {a.requestedTime}</td>
                <td style={{ padding: '0.75rem' }}>
                  <span className={`status-pill status-${a.status.toLowerCase()}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
