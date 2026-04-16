import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AccountSettings = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
        role: '',
        profile_image: ''
    });
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });
    const [msg, setMsg] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/user/me', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(response.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) navigate('/login');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [navigate]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const response = await axios.put('http://localhost:5000/api/user/update', user, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Update local storage name/role if needed
            const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
            localStorage.setItem('user', JSON.stringify({ ...storedUser, name: user.name }));
            
            setMsg({ type: 'success', text: response.data.msg });
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.msg || 'Error updating profile' });
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        
        // Validation
        if (passwords.new.length < 8) {
            setMsg({ type: 'error', text: 'New password must be at least 8 characters long' });
            return;
        }
        if (!/\d/.test(passwords.new)) {
            setMsg({ type: 'error', text: 'New password must contain at least one number' });
            return;
        }
        if (passwords.new !== passwords.confirm) {
            setMsg({ type: 'error', text: 'Passwords do not match' });
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await axios.put('http://localhost:5000/api/user/change-password', {
                current_password: passwords.current,
                new_password: passwords.new
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMsg({ type: 'success', text: response.data.msg });
            setPasswords({ current: '', new: '', confirm: '' });
        } catch (err) {
            setMsg({ type: 'error', text: err.response?.data?.msg || 'Error changing password' });
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUser({ ...user, profile_image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    if (loading) return <div className="dashboard-container"><p>Accessing your vault...</p></div>;

    return (
        <div className="dashboard-container">
            <h1 style={{ marginBottom: '2rem', color: '#0f172a' }}>Account Settings</h1>

            {msg.text && (
                <div style={{ 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    marginBottom: '1.5rem', 
                    backgroundColor: msg.type === 'success' ? '#f0fdf4' : '#fef2f2',
                    color: msg.type === 'success' ? '#166534' : '#991b1b',
                    border: `1px solid ${msg.type === 'success' ? '#dcfce7' : '#fee2e2'}`,
                    fontWeight: '500'
                }}>
                    {msg.text}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Left Side: Avatar & Role */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
                            <div style={{ 
                                width: '150px', 
                                height: '150px', 
                                borderRadius: '50%', 
                                overflow: 'hidden', 
                                border: '4px solid #f1f5f9',
                                backgroundColor: '#f8fafc',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto'
                            }}>
                                {user.profile_image ? (
                                    <img src={user.profile_image} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <span style={{ fontSize: '3rem', color: '#cbd5e1' }}>{user.name?.[0]?.toUpperCase()}</span>
                                )}
                            </div>
                            <label style={{ 
                                position: 'absolute', 
                                bottom: '5px', 
                                right: '5px', 
                                background: '#2563eb', 
                                color: 'white', 
                                padding: '8px', 
                                borderRadius: '50%', 
                                cursor: 'pointer',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}>
                                📷
                                <input type="file" style={{ display: 'none' }} accept="image/*" onChange={handleImageUpload} />
                            </label>
                        </div>
                        <h2 style={{ margin: '0 0 0.25rem 0' }}>{user.name}</h2>
                        <span style={{ 
                            padding: '4px 12px', 
                            background: '#eff6ff', 
                            color: '#2563eb', 
                            borderRadius: '20px', 
                            fontSize: '0.85rem', 
                            fontWeight: 'bold' 
                        }}>
                            {user.role}
                        </span>
                    </div>

                    <div className="card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>System Permissions</h3>
                        <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0' }}>
                            You are logged in as an <strong>{user.role}</strong>. Your access level is determined by this role. Profiles can be edited, but role changes require administrative override.
                        </p>
                    </div>
                </div>

                {/* Right Side: Profile & Password Forms */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Profile Information */}
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>Profile Information</h3>
                        <form onSubmit={handleProfileUpdate} className="grid">
                            <div className="form-group" style={{ gridColumn: 'span 2' }}>
                                <label>Full Name</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={user.name} 
                                    onChange={(e) => setUser({...user, name: e.target.value})} 
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input 
                                    type="email" 
                                    className="form-control" 
                                    value={user.email} 
                                    onChange={(e) => setUser({...user, email: e.target.value})} 
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={user.phone} 
                                    onChange={(e) => setUser({...user, phone: e.target.value})} 
                                    required
                                />
                            </div>
                            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                                <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2.5rem' }}>Update Profile</button>
                            </div>
                        </form>
                    </div>

                    {/* Change Password */}
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>Security & Password</h3>
                        <form onSubmit={handlePasswordChange} className="grid">
                            <div className="form-group" style={{ gridColumn: 'span 2' }}>
                                <label>Current Password</label>
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    value={passwords.current} 
                                    onChange={(e) => setPasswords({...passwords, current: e.target.value})} 
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>New Password</label>
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    value={passwords.new} 
                                    onChange={(e) => setPasswords({...passwords, new: e.target.value})} 
                                    placeholder="Min 8 chars, 1 number"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Confirm Password</label>
                                <input 
                                    type="password" 
                                    className="form-control" 
                                    value={passwords.confirm} 
                                    onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} 
                                    placeholder="Match new password"
                                    required
                                />
                            </div>
                            <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                                <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2.5rem', background: '#334155' }}>Change Password</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountSettings;
