import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Confirmation = ({ formData, prevStage }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/staff/create', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Staff registered successfully! Credentials created.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to save staff data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Review Staff Details</h2>
      
      <div className="section-title">Identity & Job</div>
      <div className="details-list">
        <div className="details-label">Staff Name:</div>
        <div>{formData.name}</div>
        <div className="details-label">Staff ID:</div>
        <div>(Auto-generated upon save)</div>
        <div className="details-label">Username (Email):</div>
        <div>{formData.email}</div>
        <div className="details-label">Monthly Salary:</div>
        <div>₹{formData.salary}</div>
        <div className="details-label">Department:</div>
        <div>{formData.department}</div>
        <div className="details-label">Role:</div>
        <div>{formData.role}</div>
        <div className="details-label">Reporting Manager:</div>
        <div>{formData.reporting_manager}</div>
      </div>

      <div className="section-title">KYC & Contact</div>
      <div className="details-list">
        <div className="details-label">ID Details:</div>
        <div>{formData.id_type} - {formData.id_number}</div>
        <div className="details-label">Phone:</div>
        <div>{formData.phone}</div>
        <div className="details-label">Address:</div>
        <div>{formData.address}</div>
      </div>

      <div className="section-title">Bank Details</div>
      <div className="details-list">
        <div className="details-label">Bank Name:</div>
        <div>{formData.bank_name}</div>
        <div className="details-label">Account Number:</div>
        <div>{formData.account_number}</div>
        <div className="details-label">IFSC Code:</div>
        <div>{formData.ifsc_code}</div>
      </div>

      {error && <p className="error" style={{ marginBottom: '1rem' }}>{error}</p>}

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={prevStage} className="btn btn-secondary" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Edit Details</button>
        <button 
          onClick={handleConfirm} 
          className="btn" 
          style={{ width: 'auto', padding: '0.75rem 2rem', background: '#059669' }}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save & Confirm'}
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
