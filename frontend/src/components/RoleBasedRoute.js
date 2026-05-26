// components/RoleBasedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import keycloak from '../auth/keycloak';

const RoleBasedRoute = ({ children, allowedRoles }) => {
  const [authorized, setAuthorized] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const checkRoles = () => {
      if (!keycloak.authenticated) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      const token = keycloak.tokenParsed;
      
      // Get realm roles
      const realmRoles = token?.realm_access?.roles || [];
      
      // Get client roles (if any)
      const clientRoles = token?.resource_access?.midpoint_client?.roles || [];
      
      const allRoles = [...realmRoles, ...clientRoles];
      
      // Check if user has any of the allowed roles
      const hasAccess = allowedRoles.some(role => allRoles.includes(role));
      
      setAuthorized(hasAccess);
      setLoading(false);
    };

    checkRoles();
  }, [allowedRoles]);

  if (loading) {
    return <div>Checking permissions...</div>;
  }

  if (!authorized) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleBasedRoute;