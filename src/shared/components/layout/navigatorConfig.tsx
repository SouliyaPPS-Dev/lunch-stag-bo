import { Dashboard as DashboardIcon, People as PeopleIcon } from '@mui/icons-material';
import type { MenuItem } from './SidebarMenu';

export const navigationItems: MenuItem[] = [
  {
    label: 'Dashboard',
    path: '/admin/dashboard',
    icon: <DashboardIcon />,
  },
  {
    label: 'Users',
    path: '/admin/users',
    icon: <PeopleIcon />,
  },
];
