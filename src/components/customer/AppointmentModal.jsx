import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Calendar, Clock, Car, CheckCircle, Plus } from 'lucide-react';

export const AppointmentModal = ({ provider, selectedServiceId, onClose, onSuccess }) => {
  const { currentUser, vehicles, categories, createAppointmentRequest, addVehicle } = useApp();

  const service = categories.find((c) => c.id === selectedServiceId) || categories[0];

  const [selectedVehicleId, setSelectedVehicleId] = useState(vehicles[0]?.id || '');
  const [requestedDate, setRequestedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [requestedTime, setRequestedTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  const [showAddVehicle, setShowAddVehicle] = useState(false);

  // Quick add vehicle fields
  const [newReg, setNewReg] = useState('');
  const [newMake, setNewMake] = useState('Toyota');
  const [newModel, setNewModel] = useState('Vitz');

  const handleCreateVehicle = (e) => {
    e.preventDefault();
    if (!newReg) return;
    const added = addVehicle({
      regNumber: newReg,
      make: newMake,
      model: newModel,
      year: 2018,
      fuelType: 'Petrol'
    });
    setSelectedVehicleId(added.id);
    setShowAddVehicle(false);
    setNewReg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedVehicleId) {
      alert('Please select or add a vehicle first!');
      return;
    }

    const appt = createAppointmentRequest({
      providerId: provider.id,
      serviceId: service.id,
      vehicleId: selectedVehicleId,
      requestedDate,
      requestedTime,
      notes
    });

    if (onSuccess) onSuccess(appt);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem' }}>Request Service Appointment</h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
              {provider.businessName} ({provider.town})
            </p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '0.85rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ background: 'var(--accent-amber)', color: '#000', padding: '6px', borderRadius: '6px' }}>
            <Car size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: '700' }}>REQUESTED SERVICE:</div>
            <div style={{ fontWeight: '600', color: '#fff' }}>{service ? service.name : 'General Repair'}</div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Vehicle Selector */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label className="form-label" style={{ margin: 0 }}>Select Vehicle</label>
              <button
                type="button"
                style={{ background: 'none', border: 'none', color: '#f59e0b', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px' }}
                onClick={() => setShowAddVehicle(!showAddVehicle)}
              >
                <Plus size={14} /> Add New Vehicle
              </button>
            </div>

            {showAddVehicle ? (
              <div style={{ background: '#0f172a', border: '1px dashed var(--accent-amber)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#fff', marginBottom: '0.5rem' }}>Add Vehicle to Profile</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <input
                    type="text"
                    placeholder="WP CAS-1234"
                    className="form-input"
                    value={newReg}
                    onChange={(e) => setNewReg(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Make (e.g. Toyota)"
                    className="form-input"
                    value={newMake}
                    onChange={(e) => setNewMake(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Model (e.g. Vitz)"
                    className="form-input"
                    value={newModel}
                    onChange={(e) => setNewModel(e.target.value)}
                  />
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleCreateVehicle}>
                  Save Vehicle
                </button>
              </div>
            ) : (
              <select
                className="form-select"
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                required
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.regNumber} - {v.make} {v.model} ({v.fuelType})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Date & Time Slot */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input
                type="date"
                className="form-input"
                value={requestedDate}
                onChange={(e) => setRequestedDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Slot</label>
              <select
                className="form-select"
                value={requestedTime}
                onChange={(e) => setRequestedTime(e.target.value)}
              >
                <option value="08:30 AM">08:30 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Notes / Issue Description (Optional)</label>
            <textarea
              className="form-textarea"
              rows={3}
              placeholder="e.g. Unusual squeaking sound when braking from 60km/h."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle size={16} /> Submit Appointment Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
