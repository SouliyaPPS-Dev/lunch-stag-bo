import { Box, Toolbar, useMediaQuery, useTheme } from '@mui/material';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLogout } from '../features/auth';
import {
  Navbar,
  getNavigationItems,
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
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const logoutMutation = useLogout();

  // Initialize sidebar state based on screen size
  const [sidebarOpen, setSidebarOpen] = useState(() => !isMobile);

  // Get navigation items with translations
  const navigationItems = getNavigationItems(t);

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Navbar
        onMenuClick={handleMenuClick}
        onLogout={handleLogout}
        sidebarOpen={sidebarOpen}
      />
      <Sidebar open={sidebarOpen} onClose={handleSidebarClose}>
        <SidebarMenu items={navigationItems} onItemClick={handleSidebarClose} />
      </Sidebar>
      <Box
        component='main'
        sx={{
          flexGrow: 1,
          p: 0,
          mt: 2,
          width: {
            xs: '100%',
            md: `calc(100% - ${sidebarOpen ? '240px' : '0px'})`,
          },
          maxWidth: '100%',
          marginLeft: {
            md: sidebarOpen ? '-40px' : '-250px',
          },
          bgcolor: 'background.default',
          transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflow: 'hidden',
        }}
      >
        <Toolbar />
        <Box sx={{ p: 3, overflow: 'auto', height: 'calc(100vh - 64px)' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
