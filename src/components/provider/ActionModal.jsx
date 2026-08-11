import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle, Clock, AlertTriangle, RefreshCw } from 'lucide-react';

export const ActionModal = ({ appointment, onClose }) => {
  const { updateAppointmentStatus } = useApp();

  const [actionType, setActionType] = useState('ACCEPT'); // ACCEPT, RESCHEDULE, REJECT, COMPLETE
  const [reschedDate, setReschedDate] = useState(appointment?.requestedDate || '');
  const [reschedTime, setReschedTime] = useState('02:00 PM');
  const [reason, setReason] = useState('');

  if (!appointment) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (actionType === 'ACCEPT') {
      updateAppointmentStatus(appointment.id, 'ACCEPTED');
    } else if (actionType === 'RESCHEDULE') {
      updateAppointmentStatus(appointment.id, 'RESCHEDULED', reason || 'Provider requested slot adjustment', reschedDate, reschedTime);
    } else if (actionType === 'REJECT') {
      updateAppointmentStatus(appointment.id, 'REJECTED', reason || 'Fully booked on requested date.');
    } else if (actionType === 'COMPLETE') {
      updateAppointmentStatus(appointment.id, 'COMPLETED');
    }

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem' }}>Manage Appointment Request</h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
              Ref: <span style={{ color: '#f59e0b', fontWeight: '700' }}>{appointment.appointmentNo}</span>
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Appointment Details Box */}
        <div style={{ background: '#0f172a', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: '8px', marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <div>
              <span style={{ color: '#94a3b8' }}>Customer:</span> <strong style={{ color: '#fff' }}>{appointment.customerName}</strong>
            </div>
            <div>
              <span style={{ color: '#94a3b8' }}>Phone:</span> <strong style={{ color: '#f59e0b' }}>{appointment.customerPhone}</strong>
            </div>
            <div>
              <span style={{ color: '#94a3b8' }}>Vehicle:</span> <strong style={{ color: '#fff' }}>{appointment.vehicleDetails}</strong>
            </div>
            <div>
              <span style={{ color: '#94a3b8' }}>Requested Slot:</span> <strong style={{ color: '#60a5fa' }}>{appointment.requestedDate} @ {appointment.requestedTime}</strong>
            </div>
          </div>
          <div>
            <span style={{ color: '#94a3b8' }}>Requested Service:</span> <strong style={{ color: '#10b981' }}>{appointment.serviceName}</strong>
          </div>
          {appointment.notes && (
            <div style={{ marginTop: '0.4rem', color: '#cbd5e1', fontSize: '0.85rem', fontStyle: 'italic' }}>
              "{appointment.notes}"
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Action</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                type="button"
                className={`btn btn-sm ${actionType === 'ACCEPT' ? 'btn-success' : 'btn-secondary'}`}
                onClick={() => setActionType('ACCEPT')}
              >
                <CheckCircle size={14} /> Accept Request
              </button>
              <button
                type="button"
                className={`btn btn-sm ${actionType === 'RESCHEDULE' ? 'btn-outline' : 'btn-secondary'}`}
                onClick={() => setActionType('RESCHEDULE')}
              >
                <RefreshCw size={14} /> Reschedule Slot
              </button>
              <button
                type="button"
                className={`btn btn-sm ${actionType === 'COMPLETE' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActionType('COMPLETE')}
              >
                <Clock size={14} /> Mark Completed
              </button>
              <button
                type="button"
                className={`btn btn-sm ${actionType === 'REJECT' ? 'btn-danger' : 'btn-secondary'}`}
                onClick={() => setActionType('REJECT')}
              >
                <AlertTriangle size={14} /> Reject Request
              </button>
            </div>
          </div>

          {actionType === 'RESCHEDULE' && (
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#60a5fa', marginBottom: '0.75rem' }}>Propose New Date & Time Slot</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <div>
                  <label className="form-label">New Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={reschedDate}
                    onChange={(e) => setReschedDate(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="form-label">New Time</label>
                  <select className="form-select" value={reschedTime} onChange={(e) => setReschedTime(e.target.value)}>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {(actionType === 'REJECT' || actionType === 'RESCHEDULE') && (
            <div className="form-group">
              <label className="form-label">Reason / Message for Customer</label>
              <textarea
                className="form-textarea"
                rows={2}
                placeholder="e.g. Bay 2 is fully booked. Proposed new time slot for your vehicle service."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Confirm Action
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
