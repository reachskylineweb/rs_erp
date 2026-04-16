import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './HRNavbar';

const EmployeeRecords = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/hr/employees', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setEmployees(response.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401 || err.response?.status === 403) {
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };
        fetchEmployees();
    }, [navigate]);

    return (
        <div className="dashboard-container" style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: 0 }}>
            <Navbar />

            <div style={{ padding: '3rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
                <div style={{ marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#111827', margin: '0 0 0.5rem 0' }}>Employee Records</h1>
                    <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>Management of authorized personnel data and career history.</p>
                </div>

                {loading ? (
                    <p style={{ color: '#6b7280' }}>Accessing directory...</p>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                        {employees.map((emp) => (
                            <div key={emp.id} style={{ 
                                backgroundColor: '#ffffff', 
                                borderRadius: '12px', 
                                border: '1px solid #e5e7eb',
                                overflow: 'hidden',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                <div style={{ background: '#f9fafb', padding: '1rem 1.5rem', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: '700', color: '#4f46e5', fontSize: '0.8rem' }}>{emp.employee_id}</span>
                                    <span style={{ 
                                        fontSize: '0.7rem', 
                                        padding: '4px 10px', 
                                        background: emp.is_active ? '#ecfdf5' : '#fef2f2', 
                                        color: emp.is_active ? '#065f46' : '#991b1b', 
                                        borderRadius: '20px', 
                                        fontWeight: '800',
                                        border: `1px solid ${emp.is_active ? '#d1fae5' : '#fee2e2'}`
                                    }}>
                                        {emp.is_active ? 'ACTIVE' : 'DEACTIVE'}
                                    </span>
                                </div>
                                <div style={{ padding: '1.5rem' }}>
                                    <h3 style={{ margin: '0 0 0.5rem 0', color: '#111827', fontSize: '1.1rem', fontWeight: '700' }}>{emp.name}</h3>
                                    <p style={{ margin: '0 0 1.5rem 0', fontSize: '0.875rem', color: '#6b7280', fontWeight: '500' }}>{emp.role} • {emp.department}</p>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#4b5563' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ color: '#9ca3af' }}>✉</span> {emp.email}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ color: '#9ca3af' }}>📞</span> {emp.phone}
                                        </div>
                                    </div>
                                </div>
                                <div style={{ padding: '1rem 1.5rem', background: '#f9fafb', borderTop: '1px solid #e5e7eb', marginTop: 'auto' }}>
                                    <button 
                                        onClick={() => navigate(`/hr/employee/${emp.id}`)} 
                                        style={{ background: 'none', border: 'none', color: '#4f46e5', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem', padding: 0 }}
                                    >
                                        View Personnel File →
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                
                {employees.length === 0 && !loading && (
                    <div style={{ textAlign: 'center', padding: '5rem 0' }}>
                        <p style={{ color: '#6b7280' }}>No employee records found in the directory.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeRecords;
