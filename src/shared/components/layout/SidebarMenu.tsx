import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';

export interface MenuItem {
  label: string;
  path: string;
  icon: ReactNode;
}

interface SidebarMenuProps {
  items: MenuItem[];
  onItemClick?: () => void;
}

export function SidebarMenu({ items, onItemClick }: SidebarMenuProps) {
  return (
    <List>
      {items.map((item) => (
        <ListItem key={item.path} disablePadding>
          <ListItemButton
            component={Link}
            to={item.path}
            onClick={onItemClick}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
