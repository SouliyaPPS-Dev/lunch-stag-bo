import { Drawer, Box, Toolbar } from '@mui/material';
import type { ReactNode } from 'react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

const drawerWidth = 240;

export function Sidebar({ open, onClose, children }: SidebarProps) {
  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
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
      <Box sx={{ overflow: 'auto', mt: 1 }}>
        {children}
      </Box>
    </Drawer>
  );
}
