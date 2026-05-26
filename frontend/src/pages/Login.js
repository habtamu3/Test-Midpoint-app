// pages/Login.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import keycloak from '../auth/keycloak';
import { Box, Typography, Paper, Container, CircularProgress } from '@mui/material';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initLogin = async () => {
      try {
        const authenticated = await keycloak.init({
          onLoad: 'check-sso',
          pkceMethod: 'S256',
          checkLoginIframe: false,
        });

        if (authenticated) {
          // User is already logged in, redirect to dashboard
          navigate('/dashboard');
        } else {
          // Redirect to Keycloak login
          keycloak.login();
        }
      } catch (error) {
        console.error('Login error:', error);
        setLoading(false);
      }
    };

    initLogin();
  }, [navigate]);

  if (loading) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Paper sx={{ p: 4 }}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>
              Redirecting to login...
            </Typography>
          </Paper>
        </Box>
      </Container>
    );
  }

  return null;
};

export default Login;