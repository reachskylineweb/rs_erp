import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './HRNavbar';

const HRDashboard = () => {
    const styles = {
        container: {
            backgroundColor: '#f8fafc',
            minHeight: '100vh',
            fontFamily: "'Inter', system-ui, sans-serif",
            color: '#334155'
        },
        main: {
            padding: '5rem 2rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        },
        welcomeCard: {
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
            textAlign: 'center',
            padding: '4.5rem 3rem',
            maxWidth: '650px',
            width: '100%'
        },
        title: {
            fontSize: '2.25rem',
            fontWeight: '800',
            color: '#0f172a',
            margin: '0 0 1rem 0',
            letterSpacing: '-0.025em'
        },
        subtitle: {
            fontSize: '1.25rem',
            color: '#64748b',
            margin: '0 0 3rem 0',
            fontWeight: '400'
        },
        actionBtn: {
            display: 'inline-block',
            backgroundColor: '#4f46e5',
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.9rem 2.8rem',
            borderRadius: '10px',
            fontSize: '1rem',
            fontWeight: '700',
            transition: 'all 0.2s ease',
            boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.2)'
        }
    };

    return (
        <div style={styles.container}>
            <Navbar />
            
            <main style={styles.main}>
                <div style={styles.welcomeCard}>
                    <h1 style={styles.title}>Welcome HR Manager</h1>
                    <p style={styles.subtitle}>Manage your enterprise workforce with clarity and precision.</p>
                    <Link 
                        to="/hr/add-employee" 
                        style={styles.actionBtn}
                        onMouseOver={(e) => {
                            e.target.style.backgroundColor = '#4338ca';
                            e.target.style.transform = 'translateY(-1px)';
                        }}
                        onMouseOut={(e) => {
                            e.target.style.backgroundColor = '#4f46e5';
                            e.target.style.transform = 'translateY(0)';
                        }}
                    >
                        + Add Employee
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default HRDashboard;
