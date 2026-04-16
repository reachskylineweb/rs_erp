import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const StaffRecords = () => {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStaff = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/admin/staff', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStaff(response.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401 || err.response?.status === 403) {
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };
        fetchStaff();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="dashboard-container">
            <div className="nav">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/register-staff">Register Staff</Link>
                <Link to="/admin/staff-records" className="active">Staff Records</Link>
                <button onClick={handleLogout} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontWeight: 'bold' }}>Logout</button>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', color: '#1e293b' }}>Staff Directory</h1>
                <p style={{ color: '#64748b' }}>IT Sector Professional Records - Accessing authorized personnel data.</p>
            </div>

            {loading ? (
                <p>Loading records...</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {staff.map((s) => (
                        <div key={s.id} className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid #e2e8f0', maxWidth: 'none' }}>
                            <div style={{ background: '#f8fafc', padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 'bold', color: '#2563eb', fontSize: '0.9rem' }}>{s.staff_id}</span>
                                <span style={{ fontSize: '0.75rem', padding: '2px 8px', background: s.is_active ? '#def7ec' : '#fde8e8', color: s.is_active ? '#03543f' : '#9b1c1c', borderRadius: '10px', fontWeight: 'bold' }}>
                                    {s.is_active ? 'ACTIVE' : 'INACTIVE'}
                                </span>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <h3 style={{ margin: '0 0 0.5rem 0', color: '#0f172a' }}>{s.name}</h3>
                                <p style={{ margin: '0 0 1rem 0', fontSize: '0.85rem', color: '#64748b', fontWeight: '500' }}>{s.role} | {s.department}</p>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: '#334155' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ color: '#94a3b8' }}>✉</span> {s.email}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ color: '#94a3b8' }}>📞</span> {s.phone}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ color: '#94a3b8' }}>📅</span> Joined: {s.joining_date}
                                    </div>
                                </div>
                            </div>
                            <div style={{ padding: '1rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', textAlign: 'right' }}>
                                <button onClick={() => navigate(`/staff/${s.staff_id}`)} style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: '600', cursor: 'pointer', fontSize: '0.85rem' }}>View Full File →</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StaffRecords;
