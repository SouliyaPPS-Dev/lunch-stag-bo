import {
  Message as MessageIcon,
  People as PeopleIcon,
  Subscriptions as SubscriptionsIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import {
  Box,
  Typography,
  Paper,
  Stack,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  LinearProgress,
} from '@mui/material';
import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { useGetMe } from '../../../features/auth';

export const Route = createFileRoute('/admin/dashboard/')({
  component: DashboardPage,
});

function DashboardPage() {
  const { t } = useTranslation();
  const { isLoading } = useGetMe();

  // Mock data for dashboard stats
  const stats = [
    {
      title: t('dashboard.totalUsers'),
      value: '1,234',
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: '#7CB342',
      change: '+12%',
    },
    {
      title: t('dashboard.activeSubscriptions'),
      value: '856',
      icon: <SubscriptionsIcon sx={{ fontSize: 40 }} />,
      color: '#00695C',
      change: '+8%',
    },
    {
      title: t('dashboard.messagesSent'),
      value: '3,456',
      icon: <MessageIcon sx={{ fontSize: 40 }} />,
      color: '#1976D2',
      change: '+23%',
    },
    {
      title: t('dashboard.growthRate'),
      value: '15.8%',
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      color: '#7CB342',
      change: '+5%',
    },
  ];

  // Mock data for recent users
  const recentUsers = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      status: 'Active',
      age: 28,
      joinDate: '2024-12-10',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      status: 'Active',
      age: 32,
      joinDate: '2024-12-11',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      status: 'Inactive',
      age: 45,
      joinDate: '2024-12-12',
    },
    {
      id: 4,
      name: 'Alice Brown',
      email: 'alice@example.com',
      status: 'Active',
      age: 24,
      joinDate: '2024-12-13',
    },
    {
      id: 5,
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      status: 'Active',
      age: 38,
      joinDate: '2024-12-14',
    },
  ];

  // Age distribution data
  const ageDistribution = [
    { range: '18-25', count: 234, percentage: 19 },
    { range: '26-35', count: 456, percentage: 37 },
    { range: '36-45', count: 345, percentage: 28 },
    { range: '46+', count: 199, percentage: 16 },
  ];

  if (isLoading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>{t('common.loading')}</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant='h4' gutterBottom sx={{ mb: 3 }}>
        {t('dashboard.title')}
      </Typography>

      {/* Stats Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr 1fr',
            md: 'repeat(4, 1fr)',
          },
          gap: 3,
          mb: 4,
        }}
      >
        {stats.map((stat, index) => (
          <Box key={index}>
            <Card
              sx={{
                height: '100%',
                background: `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`,
                border: `1px solid ${stat.color}30`,
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}
                >
                  <Box>
                    <Typography
                      variant='body2'
                      color='text.secondary'
                      gutterBottom
                    >
                      {stat.title}
                    </Typography>
                    <Typography variant='h4' sx={{ fontWeight: 'bold', mb: 1 }}>
                      {stat.value}
                    </Typography>
                    <Chip
                      label={stat.change}
                      size='small'
                      sx={{
                        backgroundColor: `${stat.color}20`,
                        color: stat.color,
                        fontWeight: 'bold',
                      }}
                    />
                  </Box>
                  <Box sx={{ color: stat.color, opacity: 0.8 }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 3,
        }}
      >
        {/* Recent Users Table */}
        <Box sx={{ gridRow: 1, gridColumn: 1 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant='h6' gutterBottom sx={{ mb: 2 }}>
              {t('dashboard.recentUsers')}
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>{t('dashboard.user')}</TableCell>
                    <TableCell>{t('users.email')}</TableCell>
                    <TableCell>{t('dashboard.age')}</TableCell>
                    <TableCell>{t('users.status')}</TableCell>
                    <TableCell>{t('dashboard.joinDate')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentUsers.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell>
                        <Box
                          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                        >
                          <Avatar
                            sx={{ width: 32, height: 32, bgcolor: '#7CB342' }}
                          >
                            {user.name.charAt(0)}
                          </Avatar>
                          <Typography variant='body2'>{user.name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2' color='text.secondary'>
                          {user.email}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{user.age}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={t(
                            user.status === 'Active'
                              ? 'users.active'
                              : 'users.inactive'
                          )}
                          size='small'
                          color={
                            user.status === 'Active' ? 'success' : 'default'
                          }
                          sx={{ fontWeight: 500 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2' color='text.secondary'>
                          {user.joinDate}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>

        {/* Age Distribution */}
        <Box sx={{ gridRow: 1, gridColumn: { xs: 1, md: 2 } }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant='h6' gutterBottom sx={{ mb: 3 }}>
              {t('dashboard.ageDistribution')}
            </Typography>
            <Stack spacing={3}>
              {ageDistribution.map((age, index) => (
                <Box key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      mb: 1,
                    }}
                  >
                    <Typography variant='body2' fontWeight='medium'>
                      {age.range} {t('dashboard.years')}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      {age.count} {t('dashboard.user').toLowerCase()}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant='determinate'
                    value={age.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: '#7CB34220',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#7CB342',
                        borderRadius: 4,
                      },
                    }}
                  />
                  <Typography
                    variant='caption'
                    color='text.secondary'
                    sx={{ mt: 0.5 }}
                  >
                    {age.percentage}%
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
