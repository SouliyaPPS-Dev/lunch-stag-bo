import { createFileRoute } from '@tanstack/react-router';
import { Box, Typography, Paper, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useGetMe } from '../../../features/auth';

export const Route = createFileRoute('/admin/dashboard/')({
  component: DashboardPage,
});

function DashboardPage() {
  const { t } = useTranslation();
  const { data: user, isLoading } = useGetMe();

  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>{t('common.loading')}</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('navigation.dashboard')}
      </Typography>
      
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mt: 2 }}>
        <Paper sx={{ p: 3, flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            {t('common.info')}
          </Typography>
          <Typography variant="body1">
            {t('auth.loginSuccess')}
          </Typography>
          {user && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                {t('users.name')}: {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('users.email')}: {user.email}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('users.status')}: {user.isActive ? 'Active' : 'Inactive'}
              </Typography>
            </Box>
          )}
        </Paper>
        
        <Paper sx={{ p: 3, flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            {t('app.name')}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Version: {import.meta.env.VITE_APP_VERSION || '0.0.0'}
          </Typography>
        </Paper>
      </Stack>
    </Box>
  );
}
