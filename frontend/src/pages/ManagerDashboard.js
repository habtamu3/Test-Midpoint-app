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
  Divider,
  Chip,
  Grid,
  Avatar,
  Card,
  CardContent
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LogoutIcon from '@mui/icons-material/Logout';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
// import BadgeIcon from '@mui/icons-material/Badge';
import KeyIcon from '@mui/icons-material/Key';
import GroupIcon from '@mui/icons-material/Group';

const drawerWidth = 240;

// Helper function to normalize group names (remove leading slash)
const normalizeGroup = (group) => {
  if (!group) return '';
  return group.startsWith('/') ? group.substring(1) : group;
};

const ManagerDashboard = () => {
  const { userInfo, logout, userGroups, keycloak } = useKeycloak();
  
  const handleLogout = () => {
    logout();
  };

  // Normalize groups for display
  const rawGroups = userGroups || [];
  const displayGroups = rawGroups.map(normalizeGroup);
  
  const tokenParsed = keycloak?.tokenParsed;
  
  // Get all user details from various sources
  const username = userInfo?.preferred_username || 
                   tokenParsed?.preferred_username || 
                   userInfo?.name ||
                   tokenParsed?.name ||
                   'User';
  
  const email = userInfo?.email || tokenParsed?.email || 'Not provided';
  
  // Get first name and last name safely
  const firstName = userInfo?.given_name || 
                    userInfo?.firstName || 
                    tokenParsed?.given_name ||
                    tokenParsed?.firstName ||
                    '';
  
  const lastName = userInfo?.family_name || 
                   userInfo?.lastName || 
                   tokenParsed?.family_name ||
                   tokenParsed?.lastName ||
                   '';
  
  const fullName = firstName && lastName 
    ? `${firstName} ${lastName}` 
    : firstName || lastName || 'Not provided';
  
  // Get user ID from various sources
  const userId = userInfo?.sub || 
                 tokenParsed?.sub || 
                 keycloak?.subject ||
                 'Not available';
  
  // Get session ID
  const sessionId = tokenParsed?.session_state || 
                    keycloak?.sessionId ||
                    'Not available';
  
  // Get token expiration time
  const tokenExpiration = tokenParsed?.exp 
    ? new Date(tokenParsed.exp * 1000).toLocaleString() 
    : 'Not available';
  
  // Get realm roles
  const realmRoles = tokenParsed?.realm_access?.roles || [];
  
  // Get resource roles
  const resourceRoles = tokenParsed?.resource_access?.stms_client?.roles || [];

  // Get email verified status
  const emailVerified = userInfo?.email_verified || 
                       tokenParsed?.email_verified || 
                       false;

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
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

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <AppBar position="static" color="default" sx={{ mb: 3 }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Manager Dashboard
            </Typography>
            <Typography variant="body2" sx={{ mr: 2 }}>
              {username}
            </Typography>
            <ManageAccountsIcon color="primary" />
          </Toolbar>
        </AppBar>
        
        <Container maxWidth="lg">
          {/* Welcome Card */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                {firstName ? firstName[0] : username[0]?.toUpperCase()}
              </Avatar>
              <Typography variant="h4">
                Welcome, {fullName || username}!
              </Typography>
            </Box>
          </Paper>

          {/* User Information Cards */}
          <Grid container spacing={3}>
            {/* Personal Information Card */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <PersonIcon sx={{ mr: 1 }} /> Personal Information
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Full Name</Typography>
                    <Typography variant="body1">{fullName}</Typography>
                  </Box>
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Username</Typography>
                    <Typography variant="body1">{username}</Typography>
                  </Box>
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      <EmailIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} /> Email
                    </Typography>
                    <Typography variant="body1">
                      {email}
                      {emailVerified && (
                        <Chip label="Verified" size="small" color="success" sx={{ ml: 1 }} />
                      )}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Account Information Card */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <KeyIcon sx={{ mr: 1 }} /> Account Information
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">User ID</Typography>
                    <Typography variant="body1" sx={{ fontSize: '0.9rem' }}>{userId}</Typography>
                  </Box>
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Session ID</Typography>
                    <Typography variant="body1" sx={{ fontSize: '0.9rem' }}>{sessionId}</Typography>
                  </Box>
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Token Expires</Typography>
                    <Typography variant="body1">{tokenExpiration}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Groups & Roles Card */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <GroupIcon sx={{ mr: 1 }} /> Groups & Roles
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Your Groups:
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      {displayGroups.length > 0 ? (
                        displayGroups.map((group, index) => (
                          <Chip 
                            key={index} 
                            label={group} 
                            color={group.toLowerCase() === 'manager' ? 'primary' : 'default'}
                            sx={{ mr: 1, mb: 1 }}
                          />
                        ))
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No groups assigned
                        </Typography>
                      )}
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Realm Roles:
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      {realmRoles.length > 0 ? (
                        realmRoles.map((role, index) => (
                          <Chip 
                            key={index} 
                            label={role} 
                            variant="outlined"
                            size="small"
                            sx={{ mr: 1, mb: 1 }}
                          />
                        ))
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No realm roles assigned
                        </Typography>
                      )}
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Client Roles (stms_client):
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      {resourceRoles.length > 0 ? (
                        resourceRoles.map((role, index) => (
                          <Chip 
                            key={index} 
                            label={role} 
                            variant="outlined"
                            size="small"
                            color="secondary"
                            sx={{ mr: 1, mb: 1 }}
                          />
                        ))
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No client roles assigned
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Token Debug Info (Optional - remove in production) */}
            <Grid item xs={12}>
              <Card sx={{ bgcolor: '#f5f5f5' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    🔍 Debug Information
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Typography variant="body2" component="pre" sx={{ 
                    overflow: 'auto', 
                    fontSize: '0.75rem',
                    whiteSpace: 'pre-wrap',
                    wordWrap: 'break-word'
                  }}>
                    {JSON.stringify(tokenParsed, null, 2)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default ManagerDashboard;