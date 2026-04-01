import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Link as MuiLink,
} from '@mui/material';
import authService from '../services/authService';
import { toast } from 'react-toastify';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    student_name: '',
    email_id: '',
    mobile_number: '',
    password: '',
    confirm_password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.student_name.trim()) {
      newErrors.student_name = 'Student name is required';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email_id) {
      newErrors.email_id = 'Email is required';
    } else if (!emailRegex.test(formData.email_id)) {
      newErrors.email_id = 'Invalid email format';
    }
    
    const mobileRegex = /^\d{10,15}$/;
    if (!formData.mobile_number) {
      newErrors.mobile_number = 'Mobile number is required';
    } else if (!mobileRegex.test(formData.mobile_number)) {
      newErrors.mobile_number = 'Mobile number must be 10-15 digits';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (formData.password !== formData.confirm_password) {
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
      const response = await authService.register(formData);
      toast.success(response.message);
      navigate('/login');
    } catch (err) {
      const errorData = err.response?.data;
      if (errorData) {
        if (typeof errorData === 'object') {
          setErrors(errorData);
          Object.values(errorData).forEach(error => {
            toast.error(error[0] || 'Registration failed');
          });
        } else {
          toast.error(errorData.message || 'Registration failed');
        }
      } else {
        toast.error('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Student Registration
          </Typography>
          
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Student Name"
              name="student_name"
              value={formData.student_name}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.student_name}
              helperText={errors.student_name}
            />
            
            <TextField
              fullWidth
              label="Email ID"
              name="email_id"
              type="email"
              value={formData.email_id}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.email_id}
              helperText={errors.email_id}
            />
            
            <TextField
              fullWidth
              label="Mobile Number"
              name="mobile_number"
              value={formData.mobile_number}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.mobile_number}
              helperText={errors.mobile_number}
            />
            
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.password}
              helperText={errors.password}
            />
            
            <TextField
              fullWidth
              label="Confirm Password"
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
              sx={{ mt: 3, mb: 2 }}
            >
              {loading ? 'Registering...' : 'Register'}
            </Button>
            
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate('/login')}
              sx={{ mb: 2 }}
            >
              Cancel
            </Button>
          </form>
          
          <Box sx={{ textAlign: 'center' }}>
            <MuiLink component={Link} to="/login" variant="body2">
              Already have an account? Login
            </MuiLink>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default RegisterPage;