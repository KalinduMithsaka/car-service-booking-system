import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Car, Plus, Trash2, Shield, CheckCircle } from 'lucide-react';

export const CustomerVehiclesPage = () => {
  const { vehicles, addVehicle, removeVehicle } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [regNumber, setRegNumber] = useState('');
  const [make, setMake] = useState('Toyota');
  const [model, setModel] = useState('Prius');
  const [year, setYear] = useState('2018');
  const [fuelType, setFuelType] = useState('Hybrid');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!regNumber) return;

    addVehicle({
      regNumber,
      make,
      model,
      year: parseInt(year, 10),
      fuelType
    });

    setRegNumber('');
    setShowAddForm(false);
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>GARAGE MANAGEMENT</span>
          <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>My Registered Vehicles</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Add and manage your Sri Lankan registered vehicles for fast appointment booking.</p>
        </div>

        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus size={16} /> Add New Vehicle
        </button>
      </div>

      {/* Add Vehicle Form Card */}
      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--accent-amber)', background: 'rgba(30, 41, 59, 0.95)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#f59e0b' }}>Register New Vehicle</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Registration Number</label>
                <input
                  type="text"
                  placeholder="e.g. WP CAS-5678"
                  className="form-input"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Make / Brand</label>
                <select className="form-select" value={make} onChange={(e) => setMake(e.target.value)}>
                  <option value="Toyota">Toyota</option>
                  <option value="Honda">Honda</option>
                  <option value="Nissan">Nissan</option>
                  <option value="Suzuki">Suzuki</option>
                  <option value="Mitsubishi">Mitsubishi</option>
                  <option value="Hyundai">Hyundai</option>
                  <option value="Kia">Kia</option>
                  <option value="BMW">BMW</option>
                  <option value="Mercedes-Benz">Mercedes-Benz</option>
                </select>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Model</label>
                <input
                  type="text"
                  placeholder="e.g. Prius / Vezel / Vitz"
                  className="form-input"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Manufacture Year</label>
                <input
                  type="number"
                  placeholder="2018"
                  className="form-input"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Fuel / Power Type</label>
                <select className="form-select" value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric (EV)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowAddForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <CheckCircle size={16} /> Save Vehicle to Profile
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Vehicle Cards Grid */}
      <div className="grid-3">
        {vehicles.map((v) => (
          <div key={v.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#0f172a', padding: '4px 10px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: '800', letterSpacing: '0.5px' }}>
                  {v.regNumber}
                </span>
                <span style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '2px 8px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '600' }}>
                  {v.fuelType}
                </span>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>{v.make} {v.model}</h3>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>Year: {v.year}</p>
              </div>

              <div style={{ background: '#0f172a', border: '1px solid var(--border-light)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Car size={16} className="text-amber" />
                <span>Ready for Location & Service Discovery booking</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                className="btn btn-secondary btn-sm"
                style={{ color: '#ef4444' }}
                onClick={() => {
                  if (confirm(`Remove vehicle ${v.regNumber}?`)) {
                    removeVehicle(v.id);
                  }
                }}
              >
                <Trash2 size={14} /> Remove Vehicle
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
