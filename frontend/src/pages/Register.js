import * as React from 'react';
import axios from 'axios';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { InputLabel, MenuItem, Select } from '@mui/material';

const Card = styled(MuiCard)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignSelf: 'center',
    width: '100%',
    padding: theme.spacing(4),
    gap: theme.spacing(2),
    margin: theme.spacing(4, 0),
    maxWidth: '450px',
    boxShadow: '0px 5px 15px rgba(0,0,0,0.1)',
}));

const SignUpContainer = styled(Stack)(({ theme }) => ({
    minHeight: '100vh',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(2),
    backgroundColor: '#f9f9f9',
}));

// ✅ Added isModal and onSuccess props
export default function SignUp({ isModal = false, onSuccess }) {
    const [form, setForm] = React.useState({
        emp_no: '',
        first_name: '',
        last_name: '',
        email_address: '',
        title: '',
        username: '',
        password: '',
        role: 'Officer',
    });

    const [error, setError] = React.useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', form);
            
            if (isModal && onSuccess) {
                // ✅ If used in a modal, call parent success function
                onSuccess();
            } else {
                alert('Registered successfully');
                window.location.href = '/';
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    // The Form UI itself
    const FormContent = (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
            <FormControl>
                <FormLabel sx={{ mb: 1 }}>Employee No</FormLabel>
                <TextField name="emp_no" onChange={handleChange} required fullWidth size="small" />
            </FormControl>

            <FormControl>
                <FormLabel sx={{ mb: 1 }}>First Name</FormLabel>
                <TextField name="first_name" onChange={handleChange} required fullWidth size="small" />
            </FormControl>

            <FormControl>
                <FormLabel sx={{ mb: 1 }}>Last Name</FormLabel>
                <TextField name="last_name" onChange={handleChange} required fullWidth size="small" />
            </FormControl>

            <FormControl>
                <FormLabel sx={{ mb: 1 }}>Email</FormLabel>
                <TextField
                    name="email_address"
                    type="email"
                    onChange={handleChange}
                    required
                    fullWidth
                    size="small"
                />
            </FormControl>

            <FormControl>
                <FormLabel sx={{ mb: 1 }}>Title</FormLabel>
                <TextField name="title" onChange={handleChange} fullWidth size="small" />
            </FormControl>

            <FormControl>
                <FormLabel sx={{ mb: 1 }}>Username</FormLabel>
                <TextField name="username" onChange={handleChange} required fullWidth size="small" />
            </FormControl>

            {/* Password input is always required for brand new signups */}
            <FormControl>
                <FormLabel sx={{ mb: 1 }}>Password</FormLabel>
                <TextField
                    type="password"
                    name="password"
                    onChange={handleChange}
                    required
                    fullWidth
                    size="small"
                />
            </FormControl>

            <FormControl fullWidth size="small">
                <InputLabel id="role-select-label">Role</InputLabel>
                <Select
                    labelId="role-select-label"
                    name="role"
                    value={form.role}
                    label="Role"
                    onChange={handleChange}
                >
                    <MenuItem value="Admin">Admin</MenuItem>
                    <MenuItem value="Manager">Manager</MenuItem>
                    <MenuItem value="Officer">Officer</MenuItem>
                </Select>
            </FormControl>
            
            {error && (
                <Typography color="error" variant="body2">
                    {error}
                </Typography>
            )}

            <FormControlLabel
                control={<Checkbox required />}
                label="I agree to terms"
            />

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 1 }}>
                {isModal ? 'Save User' : 'Register'}
            </Button>
        </Box>
    );

    // ✅ If rendering inside a dialog modal, bypass styled containers to prevent double borders
    if (isModal) {
        return <Box sx={{ p: 1 }}>{FormContent}</Box>;
    }

    // Default standalone SignUp screen
    return (
        <>
            <CssBaseline />
            <SignUpContainer>
                <Card>
                    <Typography variant="h4" component="h1" sx={{ textAlign: 'center', mb: 2 }}>
                        Sign up
                    </Typography>

                    {FormContent}

                    <Divider sx={{ my: 1 }}>or</Divider>

                    <Typography textAlign="center">
                        Already have an account?{' '}
                        <Link href="/" sx={{ cursor: 'pointer' }}>Sign in</Link>
                    </Typography>
                </Card>
            </SignUpContainer>
        </>
    );
}