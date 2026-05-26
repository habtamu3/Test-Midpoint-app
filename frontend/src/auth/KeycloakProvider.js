import React, { createContext, useContext, useEffect, useState } from 'react';
import keycloak from './keycloak';

const KeycloakContext = createContext();

export const useKeycloak = () => {
  const context = useContext(KeycloakContext);
  if (!context) {
    throw new Error('useKeycloak must be used within KeycloakProvider');
  }
  return context;
};

export const KeycloakProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initKeycloak = async () => {
      try {
        console.log('Initializing Keycloak with HTTPS...');
        
        const authenticated = await keycloak.init({
          onLoad: 'login-required',
          pkceMethod: 'S256',
          checkLoginIframe: false,
          // Important for self-signed certificates
          sslRequired: 'external',
        });
        
        console.log('Keycloak initialized. Authenticated:', authenticated);
        setAuthenticated(authenticated);
        
        if (authenticated) {
          const user = await keycloak.loadUserInfo();
          setUserInfo(user);
          console.log('User info loaded:', user);
        }
      } catch (err) {
        console.error('Keycloak initialization error:', err);
        setError(err.message || 'Failed to initialize authentication');
      } finally {
        setLoading(false);
      }
    };

    initKeycloak();
  }, []);

  // Helper function to check if user has a specific role
  const hasRole = (role) => {
    const roles = keycloak.tokenParsed?.realm_access?.roles || [];
    return roles.includes(role);
  };

  const login = () => keycloak.login();
  const logout = () => keycloak.logout();
  const refreshToken = () => keycloak.updateToken(30);

  const value = {
    authenticated,
    loading,
    userInfo,
    error,
    login,
    logout,
    refreshToken,
    hasRole,
    keycloak,
    token: keycloak.token,
    tokenParsed: keycloak.tokenParsed,
  };

  return (
    <KeycloakContext.Provider value={value}>
      {children}
    </KeycloakContext.Provider>
  );
};