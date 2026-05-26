// src/pages/LoginRedirect.js
import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useKeycloak } from '../context/KeycloakContext';

const LoginRedirect = () => {
  const { login, authenticated, loading } = useKeycloak();
  const navigate = useNavigate();
  const redirected = useRef(false);

  useEffect(() => {
    console.log('LoginRedirect - State:', { loading, authenticated, redirected: redirected.current });
    
    if (!loading) {
      if (!authenticated && !redirected.current) {
        console.log('Redirecting to Keycloak login...');
        redirected.current = true;
        login();
      } else if (authenticated) {
        console.log('Already authenticated, redirecting to home');
        navigate('/');
      }
    }
  }, [loading, authenticated, login, navigate]);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      gap: '20px'
    }}>
      <div>Redirecting to login page...</div>
      <div style={{ fontSize: '12px', color: '#666' }}>
        Please wait while we redirect you to Keycloak.
      </div>
    </div>
  );
};

export default LoginRedirect;