import { Logout as LogoutIcon, Menu as MenuIcon } from '@mui/icons-material';
import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onMenuClick: () => void;
  onLogout: () => void;
  sidebarOpen?: boolean;
}

export function Navbar({
  onMenuClick,
  onLogout,
  sidebarOpen = false,
}: NavbarProps) {
  const { t } = useTranslation();

  return (
    <AppBar
      position='fixed'
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, borderRadius: '0px' }}
    >
      <Toolbar>
        <IconButton
          color='inherit'
          edge='start'
          onClick={onMenuClick}
          sx={{ mr: 2 }}
          aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
        >
          {sidebarOpen ? <MenuIcon /> : <MenuIcon />}
        </IconButton>
        <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
          {/* {import.meta.env.VITE_APP_NAME || 'ewent v2'} */}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LanguageSwitcher />
          <ThemeToggle />
          <IconButton color='inherit' onClick={onLogout} title={t('logout')}>
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
