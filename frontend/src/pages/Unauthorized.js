// src/pages/Unauthorized.js
import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useKeycloak } from '../context/KeycloakContext';
import { Button, Paper, Container, Typography, Box, Chip } from '@mui/material';

const Unauthorized = () => {
  const { userInfo, userGroups, logout, authenticated, loading } = useKeycloak();
  const navigate = useNavigate();

  // Helper to check group (handles slash prefix) - defined as useCallback
  const hasGroup = useCallback((groupName) => {
    if (!userGroups || !Array.isArray(userGroups)) return false;
    const targetGroup = groupName.toLowerCase();
    return userGroups.some(group => {
      let normalized = group.startsWith('/') ? group.substring(1) : group;
      normalized = normalized.toLowerCase();
      return normalized === targetGroup;
    });
  }, [userGroups]);

  useEffect(() => {
    console.log('=== UNAUTHORIZED PAGE DEBUG ===');
    console.log('User Groups:', userGroups);
    console.log('Has Admin:', hasGroup('admin'));
    console.log('Has Manager:', hasGroup('manager'));
    console.log('Has Officer:', hasGroup('officer'));
    
    // Auto-redirect based on actual groups
    if (!loading && authenticated) {
      if (hasGroup('admin')) {
        console.log('Redirecting to /admin');
        navigate('/admin', { replace: true });
      } else if (hasGroup('manager')) {
        console.log('Redirecting to /manager');
        navigate('/manager', { replace: true });
      } else if (hasGroup('officer') || hasGroup('initiative owner')) {
        console.log('Redirecting to /officer');
        navigate('/officer', { replace: true });
      }
    }
  }, [loading, authenticated, userGroups, navigate, hasGroup]);

  const handleRetry = () => {
    window.location.href = '/';
  };

  // Normalize groups for display (remove slash prefix)
  const displayGroups = userGroups.map(group => 
    group.startsWith('/') ? group.substring(1) : group
  );

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h1" color="error">403</Typography>
        <Typography variant="h4" gutterBottom>Unauthorized Access</Typography>
        
        <Box sx={{ my: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1, textAlign: 'left' }}>
          <Typography variant="h6">Debug Info:</Typography>
          <Typography>Loading: {loading ? 'true' : 'false'}</Typography>
          <Typography>Authenticated: {authenticated ? 'true' : 'false'}</Typography>
          <Typography>Username: {userInfo?.preferred_username || 'Unknown'}</Typography>
          <Typography>Email: {userInfo?.email || 'Unknown'}</Typography>
          
          <Typography sx={{ mt: 1 }}>Your Groups (raw):</Typography>
          <Box sx={{ mt: 1 }}>
            {displayGroups.length === 0 ? (
              <Typography color="error">No groups found!</Typography>
            ) : (
              displayGroups.map((group, i) => (
                <Chip 
                  key={i} 
                  label={group} 
                  color={
                    group.toLowerCase() === 'admin' ? 'error' :
                    group.toLowerCase() === 'manager' ? 'primary' :
                    group.toLowerCase() === 'officer' ? 'success' : 'default'
                  }
                  sx={{ m: 0.5 }} 
                />
              ))
            )}
          </Box>
          
          <Typography sx={{ mt: 2 }} variant="body2">
            Role Checks:
          </Typography>
          <Typography variant="body2">
            ✅ Has Admin: {hasGroup('admin') ? 'YES' : 'NO'}
          </Typography>
          <Typography variant="body2">
            ✅ Has Manager: {hasGroup('manager') ? 'YES' : 'NO'}
          </Typography>
          <Typography variant="body2">
            ✅ Has Officer: {hasGroup('officer') ? 'YES' : 'NO'}
          </Typography>
          
          <Typography sx={{ mt: 2 }}>Required Groups: admin, manager, officer, initiative owner</Typography>
        </Box>

        <Button variant="contained" onClick={handleRetry} sx={{ mr: 2 }}>
          RETRY
        </Button>
        <Button variant="outlined" onClick={logout}>
          LOGOUT
        </Button>
      </Paper>
    </Container>
  );
};

export default Unauthorized;