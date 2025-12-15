import { createFileRoute } from '@tanstack/react-router';
import { Box, Typography, Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';

export const Route = createFileRoute('/admin/users/')({
  component: UsersPage,
});

function UsersPage() {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {t('users.title')}
      </Typography>
      
      <Paper sx={{ p: 3, mt: 2 }}>
        <Typography variant="body1" color="text.secondary">
          {t('users.list')} - Coming soon in next phase
        </Typography>
      </Paper>
    </Box>
  );
}
