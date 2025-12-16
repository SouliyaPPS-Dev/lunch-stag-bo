import { createFileRoute } from '@tanstack/react-router';
import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Stack,
  IconButton,
  InputAdornment,
  Button,
  TablePagination,
} from '@mui/material';
import {
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  Refresh as RefreshIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useGetUsers } from '../../../features/users/hooks/useGetUsers';
import { useCreateUser } from '../../../features/users/hooks/useCreateUser';
import { useUpdateUser } from '../../../features/users/hooks/useUpdateUser';
import { useDeleteUser } from '../../../features/users/hooks/useDeleteUser';
import { useDialog } from '../../../shared/components/dialog/useDialog';
import { UserFormDialog } from '../../../features/users/components/UserFormDialog';
import type { User } from '../../../features/users/types/user.types';

export const Route = createFileRoute('/admin/users/')({
  component: UsersPage,
});

interface ExtendedUser extends User {
  phone?: string;
  dob?: string;
  gender?: string;
  status?: string;
  joinDate?: string;
}

function UsersPage() {
  const { t } = useTranslation();
  const [phoneFilter, setPhoneFilter] = useState('');
  const [dobFilter, setDobFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<ExtendedUser | null>(null);

  const { showDialog } = useDialog();
  const { users: apiUsers, isLoading } = useGetUsers();
  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser();
  const deleteUserMutation = useDeleteUser();

  const handleResetFilters = () => {
    setPhoneFilter('');
    setDobFilter('');
    setGenderFilter('all');
  };

  const handleCreateClick = () => {
    setSelectedUser(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (user: ExtendedUser) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (user: ExtendedUser) => {
    showDialog({
      title: t('users.deleteConfirmTitle'),
      message: t('users.deleteConfirmMessage', { name: user.name }),
      confirmText: t('common.delete'),
      cancelText: t('common.cancel'),
      onConfirm: async () => {
        deleteUserMutation.mutate(user.id);
      },
    });
  };

  const handleFormSubmit = async (data: {
    name: string;
    email: string;
    password?: string;
    phone?: string;
    dob?: string;
    gender?: string;
  }) => {
    if (selectedUser) {
      updateUserMutation.mutate(
        { id: selectedUser.id, data },
        {
          onSuccess: () => {
            setIsFormOpen(false);
            setSelectedUser(null);
          },
        }
      );
    } else {
      if (!data.password) {
        console.error('Password is required for creating a user');
        return;
      }
      createUserMutation.mutate(
        { ...data, password: data.password },
        {
          onSuccess: () => {
            setIsFormOpen(false);
          },
        }
      );
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setSelectedUser(null);
  };

  // Mock users data - used as fallback when API returns empty
  const mockUsers: ExtendedUser[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+856 20 5555 1234',
      dob: '1995-03-15',
      gender: 'Male',
      status: 'Active',
      joinDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+856 20 5555 5678',
      dob: '1992-07-22',
      gender: 'Female',
      status: 'Active',
      joinDate: '2024-02-20',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '+856 20 5555 9012',
      dob: '1988-11-30',
      gender: 'Male',
      status: 'Inactive',
      joinDate: '2024-03-10',
    },
    {
      id: 4,
      name: 'Alice Brown',
      email: 'alice@example.com',
      phone: '+856 20 5555 3456',
      dob: '1998-05-18',
      gender: 'Female',
      status: 'Active',
      joinDate: '2024-04-05',
    },
    {
      id: 5,
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      phone: '+856 20 5555 7890',
      dob: '1990-09-25',
      gender: 'Male',
      status: 'Active',
      joinDate: '2024-05-12',
    },
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+856 20 5555 1234',
      dob: '1995-03-15',
      gender: 'Male',
      status: 'Active',
      joinDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+856 20 5555 5678',
      dob: '1992-07-22',
      gender: 'Female',
      status: 'Active',
      joinDate: '2024-02-20',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '+856 20 5555 9012',
      dob: '1988-11-30',
      gender: 'Male',
      status: 'Inactive',
      joinDate: '2024-03-10',
    },
    {
      id: 4,
      name: 'Alice Brown',
      email: 'alice@example.com',
      phone: '+856 20 5555 3456',
      dob: '1998-05-18',
      gender: 'Female',
      status: 'Active',
      joinDate: '2024-04-05',
    },
    {
      id: 5,
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      phone: '+856 20 5555 7890',
      dob: '1990-09-25',
      gender: 'Male',
      status: 'Active',
      joinDate: '2024-05-12',
    },
  ];

  // Use API data if available, otherwise use mock data
  const users =
    apiUsers.length > 0
      ? apiUsers.map((user): ExtendedUser => {
          const extUser = user as ExtendedUser;
          return {
            ...user,
            phone: extUser.phone || '',
            dob: extUser.dob || '',
            gender: extUser.gender || '',
            status: extUser.status || 'Active',
            joinDate: extUser.joinDate || user.createdAt || '',
          };
        })
      : mockUsers;

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Filter users based on filters
  const filteredUsers = users.filter((user) => {
    const matchesPhone = phoneFilter
      ? user.phone?.toLowerCase().includes(phoneFilter.toLowerCase())
      : true;
    const matchesDob = dobFilter ? user.dob?.includes(dobFilter) : true;
    const matchesGender =
      genderFilter === 'all' ? true : user.gender === genderFilter;
    return matchesPhone && matchesDob && matchesGender;
  });

  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 1.5,
          mb: 2,
        }}
      >
        <Typography variant='h4' gutterBottom>
          {t('users.title')}
        </Typography>
        <Button
          variant='contained'
          startIcon={<AddIcon />}
          onClick={handleCreateClick}
        >
          {t('users.createUser')}
        </Button>
      </Box>

      {/* Filters Section */}
      <Paper sx={{ p: 2, mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 1.5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterIcon sx={{ color: 'primary.main' }} />
            <Typography variant='h6'>{t('users.filters')}</Typography>
          </Box>
          <Button
            variant='outlined'
            startIcon={<RefreshIcon />}
            onClick={handleResetFilters}
            size='small'
          >
            {t('common.reset')}
          </Button>
        </Box>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ width: '100%' }}
        >
          <TextField
            label={t('users.phone')}
            placeholder={t('users.searchByPhone')}
            value={phoneFilter}
            onChange={(e) => setPhoneFilter(e.target.value)}
            size='small'
            sx={{ flex: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <SearchIcon />
                </InputAdornment>
              ),
              endAdornment: phoneFilter && (
                <InputAdornment position='end'>
                  <IconButton
                    size='small'
                    onClick={() => setPhoneFilter('')}
                    edge='end'
                  >
                    <ClearIcon fontSize='small' />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label={t('users.dob')}
            type='date'
            value={dobFilter}
            onChange={(e) => setDobFilter(e.target.value)}
            size='small'
            sx={{ flex: 1 }}
            InputLabelProps={{
              shrink: true,
            }}
            InputProps={{
              endAdornment: dobFilter && (
                <InputAdornment position='end'>
                  <IconButton
                    size='small'
                    onClick={() => setDobFilter('')}
                    edge='end'
                  >
                    <ClearIcon fontSize='small' />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label={t('users.gender')}
            select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            size='small'
            sx={{ flex: 1, minWidth: 150 }}
          >
            <MenuItem value='all'>{t('users.all')}</MenuItem>
            <MenuItem value='Male'>{t('users.male')}</MenuItem>
            <MenuItem value='Female'>{t('users.female')}</MenuItem>
          </TextField>
        </Stack>
      </Paper>

      {/* Users Table */}
      <Paper
        sx={{
          width: '100%',
          overflow: 'hidden',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {isLoading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flex: 1,
              p: 4,
            }}
          >
            <Typography variant='body1' color='text.secondary'>
              {t('common.loading')}
            </Typography>
          </Box>
        ) : (
          <TableContainer sx={{ flex: 1, overflow: 'auto' }}>
            <Table stickyHeader sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell>{t('dashboard.user')}</TableCell>
                  <TableCell>{t('users.phone')}</TableCell>
                  <TableCell>{t('users.dob')}</TableCell>
                  <TableCell>{t('users.gender')}</TableCell>
                  <TableCell>{t('users.status')}</TableCell>
                  <TableCell>{t('dashboard.joinDate')}</TableCell>
                  <TableCell align='center'>{t('users.actions')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedUsers.length > 0 ? (
                  paginatedUsers.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell>
                        <Box
                          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                        >
                          <Avatar
                            sx={{ width: 36, height: 36, bgcolor: '#7CB342' }}
                          >
                            {user.name.charAt(0)}
                          </Avatar>
                          <Typography variant='body2' fontWeight='medium'>
                            {user.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{user.phone}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant='body2'>{user.dob}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={t(
                            user.gender === 'Male'
                              ? 'users.male'
                              : 'users.female'
                          )}
                          size='small'
                          sx={{
                            bgcolor:
                              user.gender === 'Male'
                                ? '#1976D220'
                                : '#7CB34220',
                            color:
                              user.gender === 'Male' ? '#1976D2' : '#7CB342',
                            fontWeight: 500,
                          }}
                        />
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
                      <TableCell align='center'>
                        <Stack
                          direction='row'
                          spacing={1}
                          justifyContent='center'
                        >
                          <IconButton
                            size='small'
                            sx={{ color: '#7CB342' }}
                            title={t('users.edit')}
                            onClick={() => handleEditClick(user)}
                          >
                            <EditIcon fontSize='small' />
                          </IconButton>
                          <IconButton
                            size='small'
                            sx={{ color: 'error.main' }}
                            title={t('users.delete')}
                            onClick={() => handleDeleteClick(user)}
                          >
                            <DeleteIcon fontSize='small' />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} align='center'>
                      <Typography
                        variant='body2'
                        color='text.secondary'
                        sx={{ py: 3 }}
                      >
                        {t('users.noUsersFound')}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component='div'
          count={filteredUsers.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{ flexShrink: 0, borderTop: 1, borderColor: 'divider' }}
        />
      </Paper>

      <UserFormDialog
        open={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        user={selectedUser}
        isLoading={createUserMutation.isPending || updateUserMutation.isPending}
      />
    </Box>
  );
}
