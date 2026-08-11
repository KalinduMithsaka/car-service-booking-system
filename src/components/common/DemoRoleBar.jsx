import React from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, User, Wrench } from 'lucide-react';

export const DemoRoleBar = () => {
  const { currentUser, switchDemoRole } = useApp();

  return (
    <div className="demo-role-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94a3b8' }}>
        <span style={{ color: '#f59e0b', fontWeight: '700' }}>DEMO SIMULATOR:</span> Switch view role:
      </div>
      <div className="role-pills">
        <button
          className={`role-pill ${currentUser.role === 'CUSTOMER' ? 'active' : ''}`}
          onClick={() => switchDemoRole('customer')}
        >
          <User size={13} style={{ display: 'inline', marginRight: 4 }} />
          Customer Mode
        </button>
        <button
          className={`role-pill ${currentUser.role === 'PROVIDER' ? 'active' : ''}`}
          onClick={() => switchDemoRole('provider')}
        >
          <Wrench size={13} style={{ display: 'inline', marginRight: 4 }} />
          Service Provider Mode
        </button>
        <button
          className={`role-pill ${currentUser.role === 'ADMIN' ? 'active' : ''}`}
          onClick={() => switchDemoRole('admin')}
        >
          <Shield size={13} style={{ display: 'inline', marginRight: 4 }} />
          Admin Portal Mode
        </button>
      </div>
    </div>
  );
};
