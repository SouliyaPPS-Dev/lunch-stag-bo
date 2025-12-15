import { useState } from 'react';
import { createFileRoute, Outlet, Navigate } from '@tanstack/react-router';
import { Box, Toolbar } from '@mui/material';
import { Navbar, Sidebar, SidebarMenu, navigationItems } from '../shared/components';
import { useLogout } from '../features/auth';
import { authService } from '../features/auth';

export const Route = createFileRoute('/admin')({
  component: AdminLayout,
});

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const logoutMutation = useLogout();
  const isAuthenticated = authService.isAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  const handleMenuClick = () => {
    setSidebarOpen(true);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Navbar onMenuClick={handleMenuClick} onLogout={handleLogout} />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
        <SidebarMenu items={navigationItems} onItemClick={handleSidebarClose} />
      </Sidebar>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: '100%',
          bgcolor: 'background.default',
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
