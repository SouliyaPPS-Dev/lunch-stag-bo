import { Dashboard as DashboardIcon, People as PeopleIcon } from '@mui/icons-material';
import type { MenuItem } from './SidebarMenu';

export const getNavigationItems = (t: (key: string) => string): MenuItem[] => [
  {
    label: t('navigation.dashboard'),
    path: '/admin/dashboard',
    icon: <DashboardIcon />,
  },
  {
    label: t('navigation.users'),
    path: '/admin/users',
    icon: <PeopleIcon />,
  },
];
