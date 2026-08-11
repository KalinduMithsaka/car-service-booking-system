import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Wrench, Plus, Trash2, CheckCircle } from 'lucide-react';

export const AdminCategoriesPage = () => {
  const { categories, addCategory, deleteCategory } = useApp();

  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('Wrench');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    addCategory({ name, description, icon });
    setName('');
    setDescription('');
    setShowAddForm(false);
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <span style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase' }}>SYSTEM CATEGORIES</span>
          <h1 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Vehicle Service Categories</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Manage system repair categories available for location-based service discovery.</p>
        </div>

        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--accent-amber)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#f59e0b' }}>Add New Service Category</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Category Name</label>
                <input
                  type="text"
                  placeholder="e.g. Hybrid Battery Reconditioning"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Icon Identifier</label>
                <select className="form-select" value={icon} onChange={(e) => setIcon(e.target.value)}>
                  <option value="Disc">Disc (Brakes)</option>
                  <option value="Cpu">Cpu (Engine Tune)</option>
                  <option value="Zap">Zap (Electrical)</option>
                  <option value="BatteryCharging">BatteryCharging (Hybrid/EV)</option>
                  <option value="Wind">Wind (Air Conditioning)</option>
                  <option value="Maximize2">Maximize2 (Suspension)</option>
                  <option value="Sparkles">Sparkles (Detailing)</option>
                  <option value="Settings">Settings (Transmission)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                rows={2}
                placeholder="Description of repairs included in this category..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowAddForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <CheckCircle size={16} /> Save Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories Grid */}
      <div className="grid-3">
        {categories.map((cat) => (
          <div key={cat.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>{cat.name}</h3>
                <span style={{ fontSize: '0.75rem', color: '#f59e0b', background: 'rgba(245, 158, 11, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                  {cat.icon}
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{cat.description}</p>
            </div>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.85rem', marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                className="btn btn-secondary btn-sm"
                style={{ color: '#ef4444' }}
                onClick={() => {
                  if (confirm(`Delete category "${cat.name}"?`)) {
                    deleteCategory(cat.id);
                  }
                }}
              >
                <Trash2 size={14} /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
