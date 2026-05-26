import React, { useEffect, useState, useCallback, useMemo } from 'react';
import axios from 'axios';
import {
  Box, Paper, Button, Dialog, DialogTitle, DialogContent, 
  Drawer, AppBar, Toolbar, List, ListItem, ListItemButton, 
  ListItemIcon, ListItemText, Divider, CssBaseline, Typography,
  DialogActions
} from '@mui/material';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  People as PeopleIcon,
  Dashboard as DashboardIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import SignUp from '../Register';

const drawerWidth = 240;

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const config = useMemo(() => {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/users', config);
      const rowsWithId = res.data.map((user) => ({
        ...user,
        id: user.id || user.emp_no
      }));
      setUsers(rowsWithId);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [config]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleProcessRowUpdate = async (newRow) => {
    try {
      await axios.put(`http://localhost:5000/api/users/${newRow.id}`, newRow, config);
      return newRow;
    } catch (err) {
      alert("Update failed.");
      return users.find((u) => u.id === newRow.id);
    }
  };

  const deleteUser = useCallback((id) => async () => {
    if (window.confirm("Delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${id}`, config);
        setUsers((prevRows) => prevRows.filter((row) => row.id !== id));
      } catch (err) { console.error('Delete failed:', err); }
    }
  }, [config]);

  // ✅ Callback fired when SignUp finishes registering a user inside the Dialog
  const handleSignUpSuccess = () => {
    alert('User created successfully!');
    setOpen(false); // Close Modal
    fetchUsers();   // Refresh DataGrid rows automatically
  };

  const columns = [
    { field: 'emp_no', headerName: 'Emp No', flex: 1, minWidth: 100 },
    { field: 'first_name', headerName: 'First Name', flex: 1.5, minWidth: 130, editable: true },
    { field: 'last_name', headerName: 'Last Name', flex: 1.5, minWidth: 130, editable: true },
    { field: 'email_address', headerName: 'Email', flex: 2, minWidth: 200, editable: true },
    { field: 'username', headerName: 'Username', flex: 1, minWidth: 120, editable: true },
    { field: 'role', headerName: 'Role', flex: 1, minWidth: 100, editable: true },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 100,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<DeleteIcon color="error" />}
          label="Delete"
          onClick={deleteUser(params.id)}
        />,
      ],
    },
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      
      {/* AppBar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            ERP Admin Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon><DashboardIcon /></ListItemIcon>
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton selected>
                <ListItemIcon><PeopleIcon /></ListItemIcon>
                <ListItemText primary="Users" />
              </ListItemButton>
            </ListItem>
          </List>
          <Divider />
          <List>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon><SettingsIcon /></ListItemIcon>
                <ListItemText primary="Settings" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding onClick={() => window.location.href = '/'}>
              <ListItemButton>
                <ListItemIcon><LogoutIcon color="error" /></ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Main Content Pane */}
      <Box component="main" sx={{ flexGrow: 1, p: 0, width: `calc(100% - ${drawerWidth}px)` }}>
        <Toolbar />
        
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end', backgroundColor: '#fff' }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
          >
            Add New User
          </Button>
        </Box>

        <Paper sx={{ height: 'calc(100vh - 128px)', width: '100%', borderRadius: 0, boxShadow: 'none' }}>
          <DataGrid
            rows={users}
            columns={columns}
            loading={loading}
            processRowUpdate={handleProcessRowUpdate}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
            sx={{ border: 'none' }}
          />
        </Paper>
      </Box>

      {/* 2. ADD USER MODAL (RENDERS SIGNUP COMPONENT) */}
      <Dialog 
  open={open} 
  onClose={() => setOpen(false)}
  maxWidth="xs" // This is the fix for the stretching
  fullWidth
  PaperProps={{
    sx: { borderRadius: 2 } // Optional: makes it look more modern
  }}
>
  {/* No DialogTitle needed if SignUp has its own heading */}
  <DialogContent sx={{ p: 0 }}> 
    <SignUp isModal={true} onSuccess={handleSignUpSuccess} />
  </DialogContent>
  <DialogActions sx={{ px: 3, pb: 2 }}>
    <Button onClick={() => setOpen(false)} color="inherit">Cancel</Button>
  </DialogActions>
</Dialog>
    </Box>
  );
}