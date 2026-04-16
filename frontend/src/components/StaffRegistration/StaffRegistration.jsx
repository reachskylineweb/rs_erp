import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Stage1 from './Stage1';
import Stage2 from './Stage2';
import Confirmation from './Confirmation';

const StaffRegistration = () => {
  const [stage, setStage] = useState(1);
  const [formData, setFormData] = useState({
    // Stage 1: Job Details
    name: '',
    joining_date: '',
    salary: '',
    department: '',
    role: '',
    reporting_manager: 'CEO',
    employee_type: '',
    
    // Stage 2: Documents & Details
    id_type: '',
    id_number: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    account_holder_name: '',
    bank_name: '',
    account_number: '',
    ifsc_code: '',
    emergency_contact_name: '',
    emergency_phone: ''
  });

  const nextStage = () => setStage(stage + 1);
  const prevStage = () => setStage(stage - 1);

  const updateFormData = (newData) => {
    setFormData({ ...formData, ...newData });
  };

  return (
    <div className="dashboard-container">
      <div className="nav">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/register-staff" className="active">Register Staff</Link>
        <Link to="/admin/staff-records">Staff Records</Link>
      </div>

      <div className="stage-header">
        <div className={`stage-pill ${stage === 1 ? 'active' : ''}`}>1. Job Details</div>
        <div className={`stage-pill ${stage === 2 ? 'active' : ''}`}>2. Documents</div>
        <div className={`stage-pill ${stage === 3 ? 'active' : ''}`}>3. Confirmation</div>
      </div>

      <div className="card" style={{ maxWidth: 'none' }}>
        {stage === 1 && <Stage1 formData={formData} updateFormData={updateFormData} nextStage={nextStage} />}
        {stage === 2 && <Stage2 formData={formData} updateFormData={updateFormData} nextStage={nextStage} prevStage={prevStage} />}
        {stage === 3 && <Confirmation formData={formData} prevStage={prevStage} />}
      </div>
    </div>
  );
};

export default StaffRegistration;
