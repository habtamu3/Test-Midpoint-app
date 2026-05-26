// components/DashboardRouter.js
import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import keycloak from '../auth/keycloak';
import AdminDashboard from '../pages/AdminDashboard';
import ManagerDashboard from '../pages/ManagerDashboard';
import OfficerDashboard from '../pages/OfficerDashboard';

const DashboardRouter = () => {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserRole = () => {
      const token = keycloak.tokenParsed;
      const realmRoles = token?.realm_access?.roles || [];
      const clientRoles = token?.resource_access?.midpoint_client?.roles || [];
      const allRoles = [...realmRoles, ...clientRoles];
      
      // Check roles in priority order
      if (allRoles.includes('admin')) {
        setRole('admin');
      } else if (allRoles.includes('manager')) {
        setRole('manager');
      } else if (allRoles.includes('officer')) {
        setRole('officer');
      } else {
        setRole('none');
      }
      setLoading(false);
    };

    getUserRole();
  }, []);

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  switch (role) {
    case 'admin':
      return <AdminDashboard />;
    case 'manager':
      return <ManagerDashboard />;
    case 'officer':
      return <OfficerDashboard />;
    default:
      return <Navigate to="/unauthorized" replace />;
  }
};

export default DashboardRouter;