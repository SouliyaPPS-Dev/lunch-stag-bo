import { Box, Toolbar } from '@mui/material';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { useState } from 'react';
import { useLogout } from '../features/auth';
import {
  Navbar,
  navigationItems,
  Sidebar,
  SidebarMenu,
} from '../shared/components';

export const Route = createFileRoute('/admin')({
  // beforeLoad: ({ context, location }) => {
  //   // Check if user is authenticated using router context
  //   if (!context.auth.isAuthenticated) {
  //     // Redirect to login with return URL
  //     throw redirect({
  //       to: '/login',
  //       search: {
  //         redirect: location.href,
  //       },
  //     });
  //   }
  // },
  component: AdminLayout,
});

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const logoutMutation = useLogout();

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
        component='main'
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
