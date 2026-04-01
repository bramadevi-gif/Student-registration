import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import Layout from '../components/Layout/Layout';
import authService from '../services/authService';
import { toast } from 'react-toastify';

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    total_courses: 0,
    total_enrollments: 0,
  });
  const [loading, setLoading] = useState(true); // ✅ loading state

  // Fetch stats on component mount
  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    setLoading(true); // ✅ start loading
    try {
      const data = await authService.getAdminDashboardStats();  
      setStats(data); // ✅ update stats
      console.log(data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false); // ✅ stop loading
    }
  };

  return (
    <Layout title="Super Admin Dashboard">
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Welcome to Super Admin Dashboard
        </Typography>

        {loading ? (
          <Typography variant="h6">Loading...</Typography>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Total Students
                    </Typography>
                    <Typography variant="h3">
                      {stats.total_students}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Total Courses
                    </Typography>
                    <Typography variant="h3">
                      {stats.total_courses}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Total Enrollments
                    </Typography>
                    <Typography variant="h3">
                      {stats.total_enrollments}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h5" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                <Grid item>
                  <Button variant="contained" color="primary">
                    Manage Students
                  </Button>
                </Grid>
                <Grid item>
                  <Button variant="outlined" color="primary">
                    Manage Courses
                  </Button>
                </Grid>
                <Grid item>
                  <Button variant="contained" color="secondary">
                    View Enrollments
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </>
        )}
      </Box>
    </Layout>
  );
};

export default SuperAdminDashboard;