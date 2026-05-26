// src/auth/keycloak.js
import Keycloak from 'keycloak-js';

const keycloakConfig = {
  url: 'http://172.22.23.21:9090',
  realm: 'master',
  clientId: 'stms_client',
  publicClient: true,
  pkceMethod: 'S256',
  // Add CORS settings
  enableCors: true
};

// Singleton pattern - ensure only one instance
let keycloakInstance = null;

const getKeycloakInstance = () => {
  if (!keycloakInstance) {
    keycloakInstance = new Keycloak(keycloakConfig);
    
    // Add event listeners
    keycloakInstance.onAuthSuccess = () => {
      console.log('Keycloak: Authentication Success');
    };

    keycloakInstance.onAuthError = (error) => {
      console.error('Keycloak: Authentication Error', error);
    };

    keycloakInstance.onTokenExpired = () => {
      console.log('Keycloak: Token Expired, refreshing...');
      keycloakInstance.updateToken(30)
        .then((refreshed) => {
          if (refreshed) {
            console.log('Token refreshed successfully');
          }
        })
        .catch(() => {
          console.error('Failed to refresh token');
          keycloakInstance.login();
        });
    };

    keycloakInstance.onAuthLogout = () => {
      console.log('Keycloak: User logged out');
    };
  }
  return keycloakInstance;
};

export default getKeycloakInstance();