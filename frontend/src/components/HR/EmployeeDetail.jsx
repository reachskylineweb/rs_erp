import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PersonnelFile from '../common/PersonnelFile';

const EmployeeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [empData, setEmpData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployeeDetail = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`http://localhost:5000/api/hr/employee/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setEmpData(response.data);
            } catch (err) {
                console.error(err);
                alert("Error fetching employee details");
                navigate('/hr/employee-records');
            } finally {
                setLoading(false);
            }
        };
        fetchEmployeeDetail();
    }, [id, navigate]);

    if (loading) return <div className="dashboard-container"><p>Accessing secure database...</p></div>;

    return (
        <div className="dashboard-container">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                <button 
                    onClick={() => navigate(`/hr/edit-employee/${id}`)}
                    style={{ background: '#2563eb', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Edit Record
                </button>
            </div>
            <PersonnelFile 
                data={empData} 
                onBack={() => navigate(-1)} 
                title="Employee Dossier"
            />
        </div>
    );
};

export default EmployeeDetail;
