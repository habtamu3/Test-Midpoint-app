// src/pages/ManagerDashboard.js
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
  Divider
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LogoutIcon from '@mui/icons-material/Logout';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';

const drawerWidth = 240;

const ManagerDashboard = () => {
  const { userInfo, logout, userGroups } = useKeycloak();
  
  const handleLogout = () => {
    logout();
  };

  const groups = userGroups || [];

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
              <ListItemIcon><PeopleIcon /></ListItemIcon>
              <ListItemText primary="Team Members" />
            </ListItem>
            <ListItem button>
              <ListItemIcon><AssessmentIcon /></ListItemIcon>
              <ListItemText primary="Reports" />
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
              Manager Dashboard
            </Typography>
            <Typography variant="body2" sx={{ mr: 2 }}>
              {userInfo?.preferred_username || 'Unknown'}
            </Typography>
            <ManageAccountsIcon color="primary" />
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
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Your Groups: {groups.length > 0 ? groups.join(', ') : 'No groups assigned'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              This is the Manager Dashboard. You can manage your team and view reports.
            </Typography>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default ManagerDashboard;