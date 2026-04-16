import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and Password are required');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', { email, password });
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      if (response.data.user.force_password_change) {
        alert("First login detected. For security, please change your password.");
        navigate('/account-settings');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      if (!err.response) {
        setError('Server is unreachable. Please ensure the backend is running.');
      } else {
        setError(err.response?.data?.msg || 'Invalid credentials');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>ERP Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email or Staff/Employee ID</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Enter Email or ID"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
