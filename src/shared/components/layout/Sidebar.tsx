import { Drawer, Box, Toolbar, useTheme, useMediaQuery } from '@mui/material';
import type { ReactNode } from 'react';
import logo from '../../../assets/logo.png';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const drawerWidth = 240;

export function Sidebar({ open, onClose, children }: SidebarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'persistent'}
      open={open}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Better mobile performance
      }}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      <Toolbar />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
          borderBottom: 1,
          borderColor: 'divider',
          backgroundColor: 'background.paper',
        }}
      >
        <img
          src={logo}
          alt='Logo'
          style={{
            width: '120px',
            height: 'auto',
            objectFit: 'contain',
          }}
        />
      </Box>
      <Box sx={{ overflow: 'auto', py: 1 }}>{children}</Box>
    </Drawer>
  );
}
