import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 240;

const Sidebar = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const getMenuItems = () => {
    if (user?.role === 'STUDENT') {
      return [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/student-dashboard' },
        { text: 'Enrollments', icon: <SchoolIcon />, path: '/enrollments' },
        { text: 'My Profile', icon: <PersonIcon />, path: '/profile' },
        { text: 'Change Password', icon: <LockIcon />, path: '/change-password' },
      ];
    } else if (user?.role === 'SUPERADMIN') {
      return [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/superadmin-dashboard' },
        { text: 'Manage Students', icon: <SchoolIcon />, path: '/manage-students' },
        { text: 'My Profile', icon: <PersonIcon />, path: '/profile' },
        { text: 'Change Password', icon: <LockIcon />, path: '/change-password' },
      ];
    }
    return [];
  };

  const menuItems = getMenuItems();

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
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
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.text}
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;