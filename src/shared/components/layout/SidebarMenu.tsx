import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Link, useMatchRoute } from '@tanstack/react-router';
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
  const matchRoute = useMatchRoute();

  return (
    <List>
      {items.map((item) => {
        const isActive = !!matchRoute({ to: item.path, fuzzy: true });

        return (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              onClick={onItemClick}
              selected={isActive}
              sx={{
                borderRadius: 1,
                mx: 1,
                mb: 0.5,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                },
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive ? 'primary.contrastText' : 'inherit',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}
