import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './HRNavbar';

const EmployeeTracking = () => {
    const [employees, setEmployees] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({ department: '', role: '', status: '' });
    const [selectedIds, setSelectedIds] = useState([]);
    const navigate = useNavigate();

    const btnStyle = {
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        padding: '5px 12px',
        borderRadius: '6px',
        fontSize: '0.75rem',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '32px'
    };

    const fetchTrackingData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5000/api/hr/employees/tracking', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEmployees(response.data);
            setFilteredData(response.data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrackingData();
    }, [navigate]);

    useEffect(() => {
        let data = employees;
        if (searchTerm) {
            data = data.filter(e => e.name.toLowerCase().includes(searchTerm.toLowerCase()) || e.employee_id.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        if (filters.department) data = data.filter(e => e.department === filters.department);
        if (filters.role) data = data.filter(e => e.role === filters.role);
        if (filters.status) data = data.filter(e => e.status === (filters.status === 'Active' ? 'Active' : 'Inactive'));
        setFilteredData(data);
    }, [searchTerm, filters, employees]);

    const handleToggleStatus = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5000/api/hr/employee/status/${id}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTrackingData();
        } catch (err) {
            alert("Error updating status");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("CRITICAL ACTION: Are you sure you want to PERMANENTLY TERMINATE this record? This will revoke all access immediately.")) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/hr/employee/delete/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTrackingData();
        } catch (err) {
            alert("Error deleting employee");
        }
    };

    const handleBulkAction = async (action) => {
        if (selectedIds.length === 0) return;
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/hr/employees/bulk-action', {
                ids: selectedIds,
                action: action
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSelectedIds([]);
            fetchTrackingData();
        } catch (err) {
            alert("Error performing bulk action");
        }
    };

    const exportToCSV = () => {
        const headers = ["Employee ID", "Name", "Department", "Role", "Status", "Login Time", "Logout Time", "Work Hours"];
        const rows = filteredData.map(e => [
            e.employee_id, e.name, e.department, e.role, e.is_active ? 'Active' : 'Deactive', e.login_time, e.logout_time, e.work_hours
        ]);
        
        let csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n"
            + rows.map(r => r.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `tracking_report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
    };

    const handleSelectRow = (id) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(i => i !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    return (
        <div className="dashboard-container" style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: 0 }}>
            <Navbar />

            <div style={{ padding: '3rem 1rem', maxWidth: '1600px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a', margin: 0 }}>Personnel Tracking Directory</h1>
                        <p style={{ color: '#64748b', margin: '4px 0 0 0', fontSize: '0.9rem' }}>Comprehensive monitoring of attendance, timings, and billable work hours.</p>
                    </div>
                    <button onClick={exportToCSV} className="btn" style={{ 
                        background: '#1e293b', padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' 
                    }}>📊 EXPORT DIRECTORY</button>
                </div>

                {/* Filters */}
                <div style={{ 
                    background: 'white', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '1.5rem',
                    display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 0.5fr', gap: '1rem'
                }}>
                    <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Search Personnel</label>
                        <input type="text" className="form-control" placeholder="Search Name or ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Unit Filter</label>
                        <select className="form-control" value={filters.department} onChange={(e) => setFilters({...filters, department: e.target.value})}>
                            <option value="">All Departments</option>
                            <option value="Brand Team">Brand Team</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Campaign">Campaign</option>
                            <option value="Business Development">Business Development</option>
                        </select>
                    </div>
                    <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Status Filter</label>
                        <select className="form-control" value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
                            <option value="">All Accounts</option>
                            <option value="Active">Operational (Active)</option>
                            <option value="Inactive">Deactivated</option>
                        </select>
                    </div>
                    <button onClick={() => { setSearchTerm(''); setFilters({ department: '', role: '', status: '' }); }} style={{ 
                        alignSelf: 'flex-end', background: '#f1f5f9', border: 'none', padding: '0.6rem', borderRadius: '6px', cursor: 'pointer', fontWeight: '600'
                    }}>RESET</button>
                </div>

                {/* Bulk Action Bar */}
                {selectedIds.length > 0 && (
                    <div style={{ 
                        background: '#0f172a', padding: '1rem', borderRadius: '10px', marginBottom: '1rem', 
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white'
                    }}>
                        <span style={{ fontWeight: '500' }}>{selectedIds.length} users selected for processing</span>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button onClick={() => handleBulkAction('activate')} style={{ background: '#059669', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>ACTIVATE SELECTED</button>
                            <button onClick={() => handleBulkAction('deactivate')} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>DEACTIVATE SELECTED</button>
                        </div>
                    </div>
                )}

                {/* Professional Table */}
                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed', minWidth: '1300px' }}>
                        <thead style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                            <tr>
                                <th style={{ padding: '0.75rem 1rem', width: '60px' }}>
                                    <input type="checkbox" style={{ cursor: 'pointer' }} onChange={(e) => e.target.checked ? setSelectedIds(filteredData.map(e => e.id)) : setSelectedIds([])} />
                                </th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', textAlign: 'left', width: '25%' }}>Personnel Detail</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', textAlign: 'left', width: '15%' }}>Department</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', textAlign: 'left', width: '12%' }}>Status</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', textAlign: 'left', width: '18%' }}>Access Log (Today)</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', textAlign: 'left', width: '10%' }}>Working Hrs</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '800', color: '#64748b', textTransform: 'uppercase', textAlign: 'right', width: '25%' }}>Admin Operations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((emp) => (
                                <tr key={emp.id} style={{ borderBottom: '1px solid #f1f5f9', height: '65px' }} className="table-row">
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <input type="checkbox" style={{ cursor: 'pointer' }} checked={selectedIds.includes(emp.id)} onChange={() => handleSelectRow(emp.id)} />
                                    </td>
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '0.85rem' }}>{emp.name}</div>
                                        <div style={{ color: '#64748b', fontSize: '0.65rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{emp.employee_id} • {emp.email}</div>
                                    </td>
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <div style={{ fontWeight: '700', color: '#334155', fontSize: '0.8rem' }}>{emp.department}</div>
                                        <div style={{ color: '#94a3b8', fontSize: '0.65rem' }}>{emp.role}</div>
                                    </td>
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <div style={{ 
                                            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: '80px', padding: '3px 0', borderRadius: '4px', fontSize: '0.6rem', fontWeight: '900',
                                            background: emp.is_active ? '#ecfdf5' : '#fef2f2',
                                            color: emp.is_active ? '#065f46' : '#991b1b',
                                            border: `1px solid ${emp.is_active ? '#d1fae5' : '#fee2e2'}`,
                                            textTransform: 'uppercase'
                                        }}>
                                            {emp.is_active ? '● Active' : '● Deactive'}
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <div style={{ fontSize: '0.75rem', fontWeight: '800', display: 'flex', gap: '6px', whiteSpace: 'nowrap' }}>
                                            <span style={{ color: '#059669' }}>IN: {emp.login_time}</span>
                                            <span style={{ color: '#cbd5e1' }}>|</span>
                                            <span style={{ color: '#dc2626' }}>OUT: {emp.logout_time}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <div style={{ fontSize: '0.9rem', fontWeight: '900', color: '#1e293b' }}>
                                            {emp.work_hours} <span style={{ fontSize: '0.6rem', color: '#94a3b8' }}>HRS</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.5rem 1rem', verticalAlign: 'middle' }}>
                                        <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
                                            <button onClick={() => navigate(`/hr/employee/${emp.id}`)} style={{ ...btnStyle, flex: 1 }}>VIEW</button>
                                            <button onClick={() => navigate(`/hr/edit-employee/${emp.id}`)} style={{ ...btnStyle, flex: 1 }}>EDIT</button>
                                            <button onClick={() => handleToggleStatus(emp.id)} style={{ 
                                                ...btnStyle,
                                                flex: 1.5,
                                                background: emp.is_active ? '#fef2f2' : '#ecfdf5',
                                                color: emp.is_active ? '#be123c' : '#047857',
                                                border: `1px solid ${emp.is_active ? '#fee2e2' : '#d1fae5'}`
                                            }}>{emp.is_active ? 'DEACTIVE' : 'ACTIVE'}</button>
                                            <button onClick={() => handleDelete(emp.id)} style={{ ...btnStyle, flex: 1, color: '#dc2626', borderColor: '#fee2e2' }}>DELETE</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredData.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>No personnel matches found.</div>
                    )}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .table-row:hover { background-color: #f8fafc; }
                button:hover { opacity: 0.85; filter: contrast(1.1); }
            `}} />
        </div>
    );
};

export default EmployeeTracking;
