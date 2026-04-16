import React from 'react';

const departments = [
  'HR', 'Website', 'Brand', 'Campaign', 'Business Development', 'Financial'
];

const rolesByDept = {
  HR: ['HR Manager'],
  Website: ['Website Head'],
  Brand: ['Brand Head'],
  Campaign: ['Campaign Head'],
  'Business Development': ['Business Development Head'],
  Financial: ['Financial Head']
};

const Stage1 = ({ formData, updateFormData, nextStage }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    updateFormData({ [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.joining_date && formData.salary && formData.department && formData.role && formData.employee_type) {
      nextStage();
    } else {
      alert('Please fill all required fields');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid">
        <div className="section-title">Section 1: Identity</div>
        <div className="form-group">
          <label>Staff Name</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Staff ID</label>
          <input type="text" className="form-control" value="Auto-generated" disabled />
        </div>
        <div className="form-group">
          <label>Joining Date</label>
          <input type="date" name="joining_date" className="form-control" value={formData.joining_date} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Monthly Salary / Stipend</label>
          <input type="number" name="salary" className="form-control" value={formData.salary} onChange={handleChange} required />
        </div>

        <div className="section-title">Section 2: Roles & Department</div>
        <div className="form-group">
          <label>Department</label>
          <select name="department" className="form-control" value={formData.department} onChange={handleChange} required>
            <option value="">Select Department</option>
            {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Role / Designation</label>
          <select name="role" className="form-control" value={formData.role} onChange={handleChange} required disabled={!formData.department}>
            <option value="">Select Role</option>
            {formData.department && rolesByDept[formData.department].map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>

        <div className="section-title">Section 3: Reporting Structure</div>
        <div className="form-group">
          <label>Reporting Manager</label>
          <input type="text" className="form-control" value={formData.reporting_manager} disabled />
        </div>

        <div className="section-title">Section 4: Employment Type</div>
        <div className="form-group">
          <label>Employment Type</label>
          <select name="employee_type" className="form-control" value={formData.employee_type} onChange={handleChange} required>
            <option value="">Select Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Intern">Intern</option>
            <option value="Contract">Contract</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Next Stage</button>
      </div>
    </form>
  );
};

export default Stage1;
