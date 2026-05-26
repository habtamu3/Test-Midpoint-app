// components/Navigation.js
import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem, IconButton, Box } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { useNavigate } from 'react-router-dom';
import keycloak from '../auth/keycloak';

const Navigation = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [userRoles, setUserRoles] = useState([]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const token = keycloak.tokenParsed;
    const realmRoles = token?.realm_access?.roles || [];
    const clientRoles = token?.resource_access?.midpoint_client?.roles || [];
    setUserRoles([...realmRoles, ...clientRoles]);
    setUserName(token?.preferred_username || token?.email || 'User');
  }, []);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    keycloak.logout();
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleClose();
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          My Application
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          {userRoles.includes('admin') && (
            <Button color="inherit" onClick={() => navigate('/admin')}>
              Admin
            </Button>
          )}
          {userRoles.includes('manager') && (
            <Button color="inherit" onClick={() => navigate('/manager')}>
              Manager
            </Button>
          )}
          {userRoles.includes('officer') && (
            <Button color="inherit" onClick={() => navigate('/officer')}>
              Officer
            </Button>
          )}
        </Box>

        <IconButton
          size="large"
          aria-label="account of current user"
          aria-controls="menu-appbar"
          aria-haspopup="true"
          onClick={handleMenu}
          color="inherit"
        >
          <AccountCircle />
          <Typography sx={{ ml: 1 }}>{userName}</Typography>
        </IconButton>
        <Menu
          id="menu-appbar"
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          keepMounted
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          open={Boolean(anchorEl)}
          onClose={handleClose}
        >
          <MenuItem onClick={() => handleNavigate('/profile')}>Profile</MenuItem>
          <MenuItem onClick={handleLogout}>Logout</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;