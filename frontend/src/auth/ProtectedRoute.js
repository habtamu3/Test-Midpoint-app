// auth/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import keycloak from './keycloak';

const ProtectedRoute = ({ children, roles = [] }) => {
  const [authorized, setAuthorized] = React.useState(null);

  React.useEffect(() => {
    const checkAuth = () => {
      if (!keycloak.authenticated) {
        keycloak.login();
        return;
      }

      // Check roles
      if (roles.length > 0) {
        const userRoles = keycloak.tokenParsed?.realm_access?.roles || [];
        const hasRequiredRole = roles.some(role => userRoles.includes(role));
        
        if (!hasRequiredRole) {
          setAuthorized(false);
          return;
        }
      }
      
      setAuthorized(true);
    };

    if (keycloak.authenticated !== undefined) {
      checkAuth();
    } else {
      // Wait for Keycloak to initialize
      const interval = setInterval(() => {
        if (keycloak.authenticated !== undefined) {
          clearInterval(interval);
          checkAuth();
        }
      }, 100);
    }
  }, [roles]);

  if (authorized === null) {
    return <div>Loading... Authenticating with Keycloak</div>;
  }

  return authorized ? children : <Navigate to="/" />;
};

export default ProtectedRoute;