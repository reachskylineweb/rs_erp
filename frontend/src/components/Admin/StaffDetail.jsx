import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PersonnelFile from '../common/PersonnelFile';

const StaffDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [staffData, setStaffData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStaffDetail = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`http://localhost:5000/api/staff/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStaffData(response.data);
            } catch (err) {
                console.error(err);
                alert("Error fetching staff details");
                navigate('/admin/staff-records');
            } finally {
                setLoading(false);
            }
        };
        fetchStaffDetail();
    }, [id, navigate]);

    if (loading) return <div className="dashboard-container"><p>Verifying clearance and loading file...</p></div>;

    return (
        <div className="dashboard-container">
            <PersonnelFile 
                data={staffData} 
                onBack={() => navigate(-1)} 
                title="Staff Personnel File"
            />
        </div>
    );
};

export default StaffDetail;
