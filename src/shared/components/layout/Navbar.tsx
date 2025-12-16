import { Logout as LogoutIcon, Menu as MenuIcon } from '@mui/icons-material';
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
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
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = () => {
    setLogoutDialogOpen(false);
    onLogout();
  };

  const handleLogoutCancel = () => {
    setLogoutDialogOpen(false);
  };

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
          <IconButton
            color='inherit'
            onClick={handleLogoutClick}
            title={t('auth.logout')}
          >
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>

      {/* Logout Confirmation Dialog */}
      <Dialog
        open={logoutDialogOpen}
        onClose={handleLogoutCancel}
        aria-labelledby='logout-dialog-title'
        aria-describedby='logout-dialog-description'
      >
        <DialogTitle id='logout-dialog-title'>{t('auth.logout')}</DialogTitle>
        <DialogContent>
          <DialogContentText id='logout-dialog-description'>
            {t('auth.logoutConfirmation')}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleLogoutCancel} color='inherit'>
            {t('common.cancel')}
          </Button>
          <Button
            onClick={handleLogoutConfirm}
            color='error'
            variant='contained'
            autoFocus
          >
            {t('auth.logout')}
          </Button>
        </DialogActions>
      </Dialog>
    </AppBar>
  );
}
