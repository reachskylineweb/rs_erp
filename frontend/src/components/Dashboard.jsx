import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/user/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessage(response.data.msg);
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    };
    fetchDashboard();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="nav">
        <Link to="/dashboard" className="active">Dashboard</Link>
        <Link to="/register-staff">Register Staff</Link>
        <Link to="/admin/staff-records">Staff Records</Link>
        <Link to="/account-settings">Settings</Link>
        <button onClick={handleLogout} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
      </div>
      <div className="card" style={{ maxWidth: 'none' }}>
        <h1>{message || 'Loading...'}</h1>
        <p>This is your admin control panel.</p>
        <div style={{ marginTop: '2rem' }}>
          <Link to="/register-staff" className="btn" style={{ textDecoration: 'none', display: 'inline-block', width: 'auto' }}>Add New Staff</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
