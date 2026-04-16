import React from 'react';

const PersonnelFile = ({ data, onBack, title = "Personnel File" }) => {
    if (!data) return <p>Loading record...</p>;

    return (
        <div className="personnel-file-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={onBack} style={{ background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>← Back to Directory</button>
                <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'block' }}>Record Tracking ID</span>
                    <span style={{ fontWeight: 'bold', color: '#0f172a' }}>{data.staff_id || data.employee_id}</span>
                </div>
            </div>

            <div className="card" style={{ maxWidth: 'none', padding: '0', border: '1px solid #e2e8f0' }}>
                <div style={{ background: '#1e293b', color: 'white', padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h1 style={{ margin: '0', fontSize: '2rem' }}>{data.name}</h1>
                        <p style={{ margin: '0.5rem 0 0 0', opacity: '0.8', fontSize: '1.1rem' }}>{data.role} | {data.department}</p>
                    </div>
                    <div style={{ background: data.is_active !== false ? '#059669' : '#dc2626', padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        {data.is_active !== false ? 'ACTIVE' : 'INACTIVE'}
                    </div>
                </div>

                <div style={{ padding: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                        {/* Section 1: Employment Details */}
                        <div>
                            <h3 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#1e293b' }}>Employment Details</h3>
                            <div className="details-list" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                                <span style={{ color: '#64748b' }}>Staff/Emp ID:</span> <span style={{ fontWeight: '600' }}>{data.staff_id || data.employee_id}</span>
                                <span style={{ color: '#64748b' }}>Joining Date:</span> <span style={{ fontWeight: '600' }}>{data.joining_date}</span>
                                <span style={{ color: '#64748b' }}>Employment:</span> <span style={{ fontWeight: '600' }}>{data.employee_type}</span>
                                <span style={{ color: '#64748b' }}>Manager:</span> <span style={{ fontWeight: '600' }}>{data.reporting_manager}</span>
                                <span style={{ color: '#64748b' }}>Salary Grade:</span> <span style={{ fontWeight: '600' }}>₹{data.salary} / month</span>
                            </div>
                        </div>

                        {/* Section 2: Personal Contact */}
                        <div>
                            <h3 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#1e293b' }}>Contact Information</h3>
                            <div className="details-list" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                                <span style={{ color: '#64748b' }}>Email Address:</span> <span style={{ fontWeight: '600' }}>{data.email}</span>
                                <span style={{ color: '#64748b' }}>Phone Number:</span> <span style={{ fontWeight: '600' }}>{data.phone}</span>
                                <span style={{ color: '#64748b' }}>Residential:</span> <span style={{ fontWeight: '600' }}>{data.address || 'Not Provided'}</span>
                            </div>
                        </div>

                        {/* Section 3: Identity & KYC */}
                        <div>
                            <h3 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#1e293b' }}>KYC & Identity</h3>
                            <div className="details-list" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                                <span style={{ color: '#64748b' }}>ID Type:</span> <span style={{ fontWeight: '600' }}>{data.id_type}</span>
                                <span style={{ color: '#64748b' }}>ID Number:</span> <span style={{ fontWeight: '600' }}>{data.id_number}</span>
                                <span style={{ color: '#64748b' }}>Date of Birth:</span> <span style={{ fontWeight: '600' }}>{data.dob || 'Not Provided'}</span>
                            </div>
                        </div>

                        {/* Section 4: Banking Details */}
                        <div>
                            <h3 style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '0.5rem', marginBottom: '1rem', color: '#1e293b' }}>Financial Assets</h3>
                            <div className="details-list" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                                <span style={{ color: '#64748b' }}>Bank Name:</span> <span style={{ fontWeight: '600' }}>{data.bank_name}</span>
                                <span style={{ color: '#64748b' }}>Account No:</span> <span style={{ fontWeight: '600' }}>{data.account_number}</span>
                                <span style={{ color: '#64748b' }}>IFSC Code:</span> <span style={{ fontWeight: '600' }}>{data.ifsc_code}</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '3rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
                        <h3 style={{ color: '#1e293b', marginBottom: '1rem' }}>Emergency Contact</h3>
                        <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', display: 'flex', gap: '4rem' }}>
                            <div>
                                <span style={{ color: '#64748b', fontSize: '0.8rem', display: 'block' }}>Primary Contact Name</span>
                                <span style={{ fontWeight: 'bold' }}>{data.emergency_contact_name || 'N/A'}</span>
                            </div>
                            <div>
                                <span style={{ color: '#64748b', fontSize: '0.8rem', display: 'block' }}>Emergency Phone</span>
                                <span style={{ fontWeight: 'bold' }}>{data.emergency_phone || 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div style={{ background: '#f1f5f9', padding: '1rem 2rem', fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center' }}>
                    This is an officially generated personnel record for Reach Skyline ERP. Authorized access only.
                </div>
            </div>
        </div>
    );
};

export default PersonnelFile;
