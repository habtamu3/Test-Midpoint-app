// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { KeycloakProvider, useKeycloak } from './context/KeycloakContext';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import Unauthorized from './pages/Unauthorized';

const LoadingScreen = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    <div>Loading...</div>
  </div>
);

// Helper function to check if user has a specific group (handles slash prefix)
const hasGroup = (userGroups, groupName) => {
  if (!userGroups || !Array.isArray(userGroups)) return false;
  
  const targetGroup = groupName.toLowerCase();
  
  return userGroups.some(group => {
    // Remove leading slash if present
    let normalizedGroup = group.startsWith('/') ? group.substring(1) : group;
    normalizedGroup = normalizedGroup.toLowerCase();
    return normalizedGroup === targetGroup;
  });
};

const ProtectedRoute = ({ children, allowedGroups }) => {
  const { authenticated, loading, userGroups } = useKeycloak();

  if (loading) return <LoadingScreen />;
  if (!authenticated) return <LoadingScreen />;
  
  const hasAccess = allowedGroups.some(allowedGroup => hasGroup(userGroups, allowedGroup));
  
  if (!hasAccess) {
    console.log('Access denied for route. User groups:', userGroups, 'Required:', allowedGroups);
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

const AppRoutes = () => {
  const { loading, userGroups, authenticated } = useKeycloak();

  if (loading) return <LoadingScreen />;
  if (!authenticated) return <LoadingScreen />;

  // Determine default route based on user's groups
  const getDefaultRoute = () => {
    if (hasGroup(userGroups, 'admin')) return '/admin';
    if (hasGroup(userGroups, 'manager')) return '/manager';
    if (hasGroup(userGroups, 'officer') || hasGroup(userGroups, 'initiative owner')) return '/officer';
    return '/unauthorized';
  };

  console.log('User Groups in AppRoutes:', userGroups);
  console.log('Default route:', getDefaultRoute());

  return (
    <Routes>
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute allowedGroups={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/manager" 
        element={
          <ProtectedRoute allowedGroups={['admin', 'manager']}>
            <ManagerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/officer" 
        element={
          <ProtectedRoute allowedGroups={['admin', 'manager', 'officer', 'initiative owner']}>
            <OfficerDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/" 
        element={<Navigate to={getDefaultRoute()} replace />} 
      />
    </Routes>
  );
};

function App() {
  return (
    <KeycloakProvider>
      <Router>
        <AppRoutes />
      </Router>
    </KeycloakProvider>
  );
}

export default App;