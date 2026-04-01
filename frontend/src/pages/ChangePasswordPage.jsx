import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import { toast } from 'react-toastify';

const ChangePasswordPage = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    old_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.old_password) {
      newErrors.old_password = 'Old password is required';
    }
    
    if (!formData.new_password) {
      newErrors.new_password = 'New password is required';
    } else if (formData.new_password.length < 8) {
      newErrors.new_password = 'Password must be at least 8 characters';
    }
    
    if (formData.new_password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      await authService.changePassword(
        formData.old_password,
        formData.new_password,
        formData.confirm_password
      );
      
      // Update user to remove password reset flag
      updateUser({ ...user, password_reset_required: false });
      
      toast.success('Password changed successfully');
      
      // Redirect based on role
      if (user.role === 'STUDENT') {
        navigate('/student-dashboard');
      } else {
        navigate('/superadmin-dashboard');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to change password';
      setErrors({ form: errorMessage });
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Change Password
          </Typography>
          
          <Typography variant="body2" align="center" color="textSecondary" gutterBottom>
            You are required to change your password on first login
          </Typography>
          
          {errors.form && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errors.form}
            </Alert>
          )}
          
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Old Password"
              name="old_password"
              type="password"
              value={formData.old_password}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.old_password}
              helperText={errors.old_password}
            />
            
            <TextField
              fullWidth
              label="New Password"
              name="new_password"
              type="password"
              value={formData.new_password}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.new_password}
              helperText={errors.new_password}
            />
            
            <TextField
              fullWidth
              label="Confirm New Password"
              name="confirm_password"
              type="password"
              value={formData.confirm_password}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.confirm_password}
              helperText={errors.confirm_password}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              disabled={loading}
              sx={{ mt: 3 }}
            >
              {loading ? 'Changing Password...' : 'Change Password'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default ChangePasswordPage;