// src/context/KeycloakContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import Keycloak from 'keycloak-js';

const KeycloakContext = createContext();

const keycloakConfig = {
  url: 'http://172.22.23.21:9090',
  realm: 'master',
  clientId: 'stms_client',
  publicClient: true,
  pkceMethod: 'S256',
};

const keycloak = new Keycloak(keycloakConfig);

export const KeycloakProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState(null);
  const [userGroups, setUserGroups] = useState([]);

  useEffect(() => {
    const initKeycloak = async () => {
      try {
        console.log('Initializing Keycloak...');
        
        const auth = await keycloak.init({
          onLoad: 'login-required',
          pkceMethod: 'S256',
          checkLoginIframe: false,
        });
        
        setAuthenticated(auth);
        
        if (auth) {
          // Load user info
          const user = await keycloak.loadUserInfo();
          setUserInfo(user);
          
          // Get groups from token
          const tokenParsed = keycloak.tokenParsed;
          console.log('Token contents:', tokenParsed);
          
          // Extract groups (from the mapper we added)
          let groups = tokenParsed?.groups || [];
          
          // Fallback: try to get from realm_access if groups not found
          if (!groups.length && tokenParsed?.realm_access?.roles) {
            groups = tokenParsed.realm_access.roles;
          }
          
          // Ensure proper case for matching
          groups = groups.map(g => {
            // Convert to proper case for matching
            if (g.toLowerCase() === 'initiative owner') return 'Initiative Owner';
            if (g.toLowerCase() === 'officer') return 'Officer';
            if (g.toLowerCase() === 'admin') return 'admin';
            if (g.toLowerCase() === 'manager') return 'manager';
            return g;
          });
          
          setUserGroups(groups);
          console.log('User groups:', groups);
        }
      } catch (error) {
        console.error('Keycloak init error:', error);
      } finally {
        setLoading(false);
      }
    };
    
    initKeycloak();
  }, []);

  const logout = () => {
    keycloak.logout();
  };

  const hasGroup = (groupName) => {
    return userGroups.some(g => g.toLowerCase() === groupName.toLowerCase());
  };

  return (
    <KeycloakContext.Provider value={{
      authenticated,
      loading,
      userInfo,
      userGroups,
      logout,
      hasGroup,
      keycloak,
    }}>
      {children}
    </KeycloakContext.Provider>
  );
};

export const useKeycloak = () => {
  const context = useContext(KeycloakContext);
  if (!context) {
    throw new Error('useKeycloak must be used within a KeycloakProvider');
  }
  return context;
};