// src/pages/OfficerDashboard.js
import { useKeycloak } from '../context/KeycloakContext';
import { 
  Box, 
  Typography, 
  Paper, 
  Container, 
  AppBar, 
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import LogoutIcon from '@mui/icons-material/Logout';
import SecurityIcon from '@mui/icons-material/Security';

const drawerWidth = 240;

// Helper to normalize group names
const normalizeGroup = (group) => {
  if (group.startsWith('/')) return group.substring(1);
  return group;
};

const OfficerDashboard = () => {
  const { userInfo, logout, userGroups } = useKeycloak();
  
  const handleLogout = () => {
    logout();
  };

  const groups = userGroups || [];
  const isInitiativeOwner = groups.some(g => {
    const normalized = normalizeGroup(g).toLowerCase();
    return normalized === 'initiative owner' || 
           normalized === 'initiative_owner' ||
           normalized === 'initiative-owner';
  });

  // Display normalized group names
  const displayGroups = groups.map(normalizeGroup);

  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItem button>
              <ListItemIcon><DashboardIcon /></ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItem>
            <ListItem button>
              <ListItemIcon><AssignmentIcon /></ListItemIcon>
              <ListItemText primary="Initiatives" />
            </ListItem>
          </List>
          <Divider />
          <List>
            <ListItem button onClick={handleLogout}>
              <ListItemIcon><LogoutIcon /></ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <AppBar position="static" color="default" sx={{ mb: 3 }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Officer Dashboard
            </Typography>
            <Typography variant="body2" sx={{ mr: 2 }}>
              {userInfo?.preferred_username || 'Unknown'}
            </Typography>
            <SecurityIcon color="primary" />
          </Toolbar>
        </AppBar>
        
        <Container maxWidth="lg">
          <Paper sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Welcome, {userInfo?.preferred_username || 'User'}!
            </Typography>
            <Typography variant="body1">
              Email: {userInfo?.email || 'Not provided'}
            </Typography>
            <Typography variant='body1'>Full Name: {userInfo.firstName}{userInfo.lastName}</Typography>
            <Box sx={{ mt: 2, mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Your Groups: 
              </Typography>
              <Box sx={{ mt: 1 }}>
                {displayGroups.map((group, index) => (
                  <Chip 
                    key={index} 
                    label={group} 
                    color={group === 'Initiative Owner' ? 'success' : 'default'}
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>
            </Box>
            {isInitiativeOwner && (
              <Typography variant="body2" color="success.main" sx={{ mt: 2 }}>
                ✅ You have been granted Initiative Owner privileges.
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              This is the Officer Dashboard. You can manage initiatives and view assignments.
            </Typography>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default OfficerDashboard;