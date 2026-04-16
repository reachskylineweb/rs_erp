import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from './HRNavbar';

const AddEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    joining_date: '',
    salary: '',
    department: '',
    role: '',
    employee_type: '',
    reporting_manager: '',
    id_type: 'Aadhaar',
    id_number: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    bank_name: '',
    account_holder_name: '',
    account_number: '',
    ifsc_code: '',
    emergency_contact_name: '',
    emergency_phone: ''
  });

  useEffect(() => {
    if (id) {
      const fetchEmployee = async () => {
        setLoading(true);
        try {
          const token = localStorage.getItem('token');
          const response = await axios.get(`http://localhost:5000/api/hr/employee/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setFormData(response.data);
        } catch (err) {
          console.error(err);
          alert("Error loading employee data");
        } finally {
          setLoading(false);
        }
      };
      fetchEmployee();
    }
  }, [id]);

  const [errors, setErrors] = useState({});

  const departments = {
    'Brand Team': ['Content Writer', 'Video Editor', 'Graphic Designer', 'QC Creative Team'],
    'Business Development': ['Telecaller (IBD)', 'D Medhva BD', 'Intern BD'],
    'Web Development': ['Web Developer', 'Developer', 'AI Engineer', 'QC Tech Team'],
    'Campaign': ['SEO Analyst', 'Social Media Manager', 'Meta Ads Specialist', 'Google Ads Specialist'],
    'Finance': ['Accountant', 'CA']
  };

  const managers = [
    'Brand Manager',
    'Web Head',
    'Campaign Manager',
    'Business Development Head',
    'Finance Head'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'department') {
      setFormData(prev => ({ ...prev, department: value, role: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.joining_date) newErrors.joining_date = 'Joining date is required';
    if (!formData.salary) newErrors.salary = 'Salary is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.role) newErrors.role = 'Role is required';
    if (!formData.employee_type) newErrors.employee_type = 'Employee type is required';
    if (!formData.reporting_manager) newErrors.reporting_manager = 'Reporting manager is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (formData.id_type === 'Aadhaar') {
      if (!/^\d{12}$/.test(formData.id_number)) newErrors.id_number = 'Aadhaar must be exactly 12 digits';
    } else {
      if (!/^[A-Z0-9]{10}$/i.test(formData.id_number)) newErrors.id_number = 'PAN must be exactly 10 alphanumeric characters';
    }
    if (!formData.email.includes('@')) newErrors.email = 'Invalid email format';
    if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be exactly 10 digits';
    if (!/^[A-Z0-9]{11}$/i.test(formData.ifsc_code)) newErrors.ifsc_code = 'IFSC must be 11 alphanumeric characters';
    if (!/^\d{10}$/.test(formData.emergency_phone)) newErrors.emergency_phone = 'Emergency phone must be exactly 10 digits';
    if (!formData.bank_name) newErrors.bank_name = 'Bank name is required';
    if (!formData.account_number) newErrors.account_number = 'Account number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = (e) => {
    e.preventDefault();
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      if (id) {
        await axios.put(`http://localhost:5000/api/hr/employee/${id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Employee updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/hr/employee/create', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Employee created successfully!');
      }
      navigate('/hr/employee-records');
    } catch (err) {
      alert(err.response?.data?.msg || 'Error saving employee');
    }
  };

  return (
    <div className="dashboard-container" style={{ backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem', gap: '1rem' }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{ 
              padding: '0.75rem 1.5rem', 
              borderRadius: '8px', 
              fontSize: '0.85rem', 
              fontWeight: '700',
              backgroundColor: step === s ? '#4f46e5' : '#ffffff',
              color: step === s ? '#ffffff' : '#6b7280',
              border: `1px solid ${step === s ? '#4f46e5' : '#e5e7eb'}`,
              boxShadow: step === s ? '0 4px 6px -1px rgba(79, 70, 229, 0.2)' : 'none',
              transition: 'all 0.3s'
            }}>
              {s === 1 ? '1. Job Details' : s === 2 ? '2. Documents' : '3. Confirmation'}
            </div>
          ))}
        </div>

      <div className="card" style={{ maxWidth: 'none' }}>
        {step === 1 && (
          <form onSubmit={nextStep}>
            <div className="grid">
              <div className="section-title">Section 1: Identity</div>
              <div className="form-group">
                <label>Employee Name</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleInputChange} />
                {errors.name && <small style={{color: 'red'}}>{errors.name}</small>}
              </div>
              <div className="form-group">
                <label>Employee ID</label>
                <input type="text" className="form-control" value="Auto-generated" disabled />
              </div>
              <div className="form-group">
                <label>Joining Date</label>
                <input type="date" name="joining_date" className="form-control" value={formData.joining_date} onChange={handleInputChange} />
                {errors.joining_date && <small style={{color: 'red'}}>{errors.joining_date}</small>}
              </div>
              <div className="form-group">
                <label>Monthly Salary</label>
                <input type="number" name="salary" className="form-control" value={formData.salary} onChange={handleInputChange} />
                {errors.salary && <small style={{color: 'red'}}>{errors.salary}</small>}
              </div>

              <div className="section-title">Section 2: Roles & Department</div>
              <div className="form-group">
                <label>Department</label>
                <select name="department" className="form-control" value={formData.department} onChange={handleInputChange}>
                  <option value="">Select Department</option>
                  {Object.keys(departments).map(dept => <option key={dept} value={dept}>{dept}</option>)}
                </select>
                {errors.department && <small style={{color: 'red'}}>{errors.department}</small>}
              </div>
              <div className="form-group">
                <label>Role / Designation</label>
                <select name="role" className="form-control" value={formData.role} onChange={handleInputChange} disabled={!formData.department}>
                  <option value="">Select Role</option>
                  {formData.department && departments[formData.department].map(role => <option key={role} value={role}>{role}</option>)}
                </select>
                {errors.role && <small style={{color: 'red'}}>{errors.role}</small>}
              </div>

              <div className="section-title">Section 3: Reporting Structure</div>
              <div className="form-group">
                <label>Reporting Manager</label>
                <select name="reporting_manager" className="form-control" value={formData.reporting_manager} onChange={handleInputChange}>
                  <option value="">Select Manager</option>
                  {managers.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
                {errors.reporting_manager && <small style={{color: 'red'}}>{errors.reporting_manager}</small>}
              </div>

              <div className="section-title">Section 4: Employment Type</div>
              <div className="form-group">
                <label>Employment Type</label>
                <select name="employee_type" className="form-control" value={formData.employee_type} onChange={handleInputChange}>
                  <option value="">Select Type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Intern">Intern</option>
                  <option value="Freelance">Freelance</option>
                </select>
                {errors.employee_type && <small style={{color: 'red'}}>{errors.employee_type}</small>}
              </div>
            </div>
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Next Stage</button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={nextStep}>
            <div className="grid">
              <div className="section-title">Section 1: KYC & Personal</div>
              <div className="form-group">
                <label>ID Type</label>
                <select name="id_type" className="form-control" value={formData.id_type} onChange={handleInputChange}>
                  <option value="Aadhaar">Aadhaar</option>
                  <option value="PAN">PAN</option>
                </select>
              </div>
              <div className="form-group">
                <label>ID Number</label>
                <input type="text" name="id_number" className="form-control" value={formData.id_number} onChange={handleInputChange} placeholder={formData.id_type === 'Aadhaar' ? '12 digits' : '10 alphanumeric'} />
                {errors.id_number && <small style={{color: 'red'}}>{errors.id_number}</small>}
              </div>
              <div className="form-group">
                <label>Personal Email</label>
                <input type="email" name="email" className="form-control" value={formData.email} onChange={handleInputChange} />
                {errors.email && <small style={{color: 'red'}}>{errors.email}</small>}
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleInputChange} />
                {errors.phone && <small style={{color: 'red'}}>{errors.phone}</small>}
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" name="dob" className="form-control" value={formData.dob} onChange={handleInputChange} />
              </div>
              <div className="form-group full-width">
                <label>Address</label>
                <textarea name="address" className="form-control" value={formData.address} onChange={handleInputChange} rows="3"></textarea>
              </div>

              <div className="section-title">Section 2: Financial Details</div>
              <div className="form-group">
                <label>Bank Name</label>
                <input type="text" name="bank_name" className="form-control" value={formData.bank_name} onChange={handleInputChange} />
                {errors.bank_name && <small style={{color: 'red'}}>{errors.bank_name}</small>}
              </div>
              <div className="form-group">
                <label>Account Number</label>
                <input type="text" name="account_number" className="form-control" value={formData.account_number} onChange={handleInputChange} />
                {errors.account_number && <small style={{color: 'red'}}>{errors.account_number}</small>}
              </div>
              <div className="form-group">
                <label>IFSC Code</label>
                <input type="text" name="ifsc_code" className="form-control" value={formData.ifsc_code} onChange={handleInputChange} />
                {errors.ifsc_code && <small style={{color: 'red'}}>{errors.ifsc_code}</small>}
              </div>

              <div className="section-title">Section 3: Emergency Details</div>
              <div className="form-group">
                <label>Emergency Contact Name</label>
                <input type="text" name="emergency_contact_name" className="form-control" value={formData.emergency_contact_name} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Emergency Phone</label>
                <input type="text" name="emergency_phone" className="form-control" value={formData.emergency_phone} onChange={handleInputChange} />
                {errors.emergency_phone && <small style={{color: 'red'}}>{errors.emergency_phone}</small>}
              </div>
            </div>
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
              <button type="button" onClick={prevStep} className="btn btn-secondary" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Back</button>
              <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Next Stage</button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Review Employee Details</h2>
            
            <div className="section-title">Identity & Job</div>
            <div className="details-list">
              <div className="details-label">Employee Name:</div>
              <div>{formData.name}</div>
              <div className="details-label">Employee ID:</div>
              <div>(Auto-generated)</div>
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

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
              <button onClick={prevStep} className="btn btn-secondary" style={{ width: 'auto', padding: '0.75rem 2rem' }}>Edit Details</button>
              <button 
                onClick={handleSubmit} 
                className="btn" 
                style={{ width: 'auto', padding: '0.75rem 2rem', background: '#059669' }}
              >
                Save & Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
};

export default AddEmployee;
