import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const navItems = [
        { label: 'Dashboard', path: '/hr-dashboard' },
        { label: 'Add Employee', path: '/hr/add-employee' },
        { label: 'Employee Records', path: '/hr/employee-records' },
        { label: 'Tracking', path: '/hr/employee-tracking' },
        { label: 'Settings', path: '/account-settings' },
    ];

    const styles = {
        navbar: {
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid #e2e8f0',
            padding: '0 3rem',
            height: '72px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            fontFamily: "'Inter', sans-serif"
        },
        navLinks: {
            display: 'flex',
            gap: '3.5rem',
            alignItems: 'center',
            height: '100%'
        },
        link: (isActive) => ({
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: isActive ? '700' : '600',
            color: isActive ? '#4f46e5' : '#64748b',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            borderBottom: isActive ? '3px solid #4f46e5' : '3px solid transparent',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            opacity: isActive ? 1 : 0.8,
            letterSpacing: '0.01em'
        }),
        logoutBtn: {
            background: '#fef2f2',
            border: '1px solid #fee2e2',
            color: '#dc2626',
            fontSize: '0.75rem',
            fontWeight: '800',
            cursor: 'pointer',
            padding: '0.6rem 1.5rem',
            borderRadius: '10px',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        }
    };

    return (
        <nav style={styles.navbar}>
            <div style={styles.navLinks}>
                {navItems.map((item) => (
                    <Link 
                        key={item.path} 
                        to={item.path} 
                        style={styles.link(location.pathname === item.path)}
                    >
                        {item.label}
                    </Link>
                ))}
            </div>
            <button 
                onClick={handleLogout} 
                style={styles.logoutBtn}
                onMouseOver={(e) => {
                    e.target.style.backgroundColor = '#fecaca';
                    e.target.style.transform = 'translateY(-1px)';
                }}
                onMouseOut={(e) => {
                    e.target.style.backgroundColor = '#fef2f2';
                    e.target.style.transform = 'translateY(0)';
                }}
            >
                Logout
            </button>
        </nav>
    );
};

export default Navbar;
