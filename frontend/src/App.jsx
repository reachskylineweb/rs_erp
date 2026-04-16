import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StaffDashboard from './components/StaffDashboard';
import StaffRegistration from './components/StaffRegistration/StaffRegistration';
import HRDashboard from './components/HR/HRDashboard';
import AddEmployee from './components/HR/AddEmployee';
import StaffRecords from './components/Admin/StaffRecords';
import StaffDetail from './components/Admin/StaffDetail';
import EmployeeRecords from './components/HR/EmployeeRecords';
import EmployeeDetail from './components/HR/EmployeeDetail';
import EmployeeTracking from './components/HR/EmployeeTracking';
import AccountSettings from './components/common/AccountSettings';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

const RoleBasedDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (user.role === 'Admin') return <Dashboard />;
  if (user.role === 'HR' || user.role === 'HR Manager') return <HRDashboard />;
  return <StaffDashboard />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Common Dashboard Route */}
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <RoleBasedDashboard />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/account-settings" 
          element={
            <PrivateRoute>
              <AccountSettings />
            </PrivateRoute>
          } 
        />

        {/* Admin Routes */}
        <Route 
          path="/register-staff" 
          element={
            <PrivateRoute>
              <StaffRegistration />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/admin/staff-records" 
          element={
            <PrivateRoute>
              <StaffRecords />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/staff/:id" 
          element={
            <PrivateRoute>
              <StaffDetail />
            </PrivateRoute>
          } 
        />

        {/* HR Routes */}
        <Route 
          path="/hr-dashboard" 
          element={
            <PrivateRoute>
              <HRDashboard />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/hr/employee-records" 
          element={
            <PrivateRoute>
              <EmployeeRecords />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/hr/employee/:id" 
          element={
            <PrivateRoute>
              <EmployeeDetail />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/hr/add-employee" 
          element={
            <PrivateRoute>
              <AddEmployee />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/hr/edit-employee/:id" 
          element={
            <PrivateRoute>
              <AddEmployee />
            </PrivateRoute>
          } 
        />
        <Route 
          path="/hr/employee-tracking" 
          element={
            <PrivateRoute>
              <EmployeeTracking />
            </PrivateRoute>
          } 
        />

        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
