import React, { useState } from 'react';

const Stage2 = ({ formData, updateFormData, nextStage, prevStage }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateFormData({ [name]: value });
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    // Aadhaar / PAN validation
    if (formData.id_type === 'Aadhaar') {
      if (!/^\d{12}$/.test(formData.id_number)) {
        newErrors.id_number = 'Aadhaar must be exactly 12 digits';
      }
    } else if (formData.id_type === 'PAN') {
      if (!/^[A-Z0-9]{10}$/i.test(formData.id_number)) {
        newErrors.id_number = 'PAN must be 10 characters (alphanumeric)';
      }
    }

    // Phone validation
    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be exactly 10 digits';
    }

    // Email validation
    if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }

    // IFSC validation
    if (!/^[A-Z0-9]{11}$/i.test(formData.ifsc_code)) {
      newErrors.ifsc_code = 'IFSC must be 11 characters (alphanumeric)';
    }

    // Emergency phone
    if (!/^\d{10}$/.test(formData.emergency_phone)) {
      newErrors.emergency_phone = 'Emergency phone must be 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      nextStage();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid">
        <div className="section-title">Section 1: KYC & Personal</div>
        <div className="form-group">
          <label>ID Type</label>
          <select name="id_type" className="form-control" value={formData.id_type} onChange={handleChange} required>
            <option value="">Select ID Type</option>
            <option value="Aadhaar">Aadhaar</option>
            <option value="PAN">PAN</option>
          </select>
        </div>
        <div className="form-group">
          <label>ID Number</label>
          <input type="text" name="id_number" className="form-control" value={formData.id_number} onChange={handleChange} required />
          {errors.id_number && <p className="error">{errors.id_number}</p>}
        </div>
        <div className="form-group">
          <label>Personal Email</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>
        <div className="form-group">
          <label>Date of Birth</label>
          <input type="date" name="dob" className="form-control" value={formData.dob} onChange={handleChange} required />
        </div>
        <div className="form-group full-width">
          <label>Address</label>
          <textarea name="address" className="form-control" value={formData.address} onChange={handleChange} required rows="3"></textarea>
        </div>

        <div className="section-title">Section 2: Financial Details</div>
        <div className="form-group">
          <label>Account Holder Name</label>
          <input type="text" name="account_holder_name" className="form-control" value={formData.account_holder_name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Bank Name</label>
          <input type="text" name="bank_name" className="form-control" value={formData.bank_name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Account Number</label>
          <input type="text" name="account_number" className="form-control" value={formData.account_number} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>IFSC Code</label>
          <input type="text" name="ifsc_code" className="form-control" value={formData.ifsc_code} onChange={handleChange} required />
          {errors.ifsc_code && <p className="error">{errors.ifsc_code}</p>}
        </div>

        <div className="section-title">Section 3: Emergency Details</div>
        <div className="form-group">
          <label>Emergency Contact Name</label>
          <input type="text" name="emergency_contact_name" className="form-control" value={formData.emergency_contact_name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Emergency Phone</label>
          <input type="text" name="emergency_phone" className="form-control" value={formData.emergency_phone} onChange={handleChange} required />
          {errors.emergency_phone && <p className="error">{errors.emergency_phone}</p>}
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
        <button type="button" onClick={prevStage} className="btn btn-secondary" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Previous</button>
        <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Next Stage</button>
      </div>
    </form>
  );
};

export default Stage2;
