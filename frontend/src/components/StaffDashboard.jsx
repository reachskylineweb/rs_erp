import React from 'react';
import { useNavigate } from 'react-router-dom';

const StaffDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="nav">
        <span style={{ fontWeight: 'bold', color: '#1e293b' }}>Staff Portal</span>
        <button onClick={() => navigate('/account-settings')} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', fontWeight: 'bold' }}>Settings</button>
        <button onClick={handleLogout} style={{ marginLeft: '1rem', background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
      </div>
      <div className="card">
        <h1>Hi {user.name}!</h1>
        <p>Welcome to your staff dashboard. You are logged in as <strong>{user.role}</strong>.</p>
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Use the <strong>Settings</strong> link above to update your profile or change your password.</p>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;
