import { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Alert,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Snackbar,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon, Add as AddIcon } from '@mui/icons-material';
import { useGetUsers, useCreateUser, useUpdateUser, useDeleteUser } from '../hooks';
import { useTranslatedError } from '../../../shared/hooks';
import type { CreateUserInput, UpdateUserInput } from '../types/user.types';

/**
 * Example component demonstrating i18n error handling
 * Shows how to use useTranslatedError hook with TanStack Query
 */
export function UsersListWithI18nErrors() {
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'info',
  });

  // Translation hook for errors
  const { translateError, getTranslatedErrorWithDetail } = useTranslatedError();

  // Query hooks
  const { users, isLoading, error, isError } = useGetUsers({ limit: 10 });

  // Mutation hooks
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  // Handle create user
  const handleCreate = () => {
    const newUser: CreateUserInput = {
      name: 'New User',
      email: `user${Date.now()}@example.com`,
      password: 'password123',
    };

    createMutation.mutate(newUser, {
      onSuccess: () => {
        setSnackbar({
          open: true,
          message: 'User created successfully',
          severity: 'success',
        });
      },
      onError: (error) => {
        const { message, detail } = getTranslatedErrorWithDetail(error);
        setSnackbar({
          open: true,
          message: detail ? `${message}: ${detail}` : message,
          severity: 'error',
        });
      },
    });
  };

  // Handle update user
  const handleUpdate = (id: number) => {
    const updateData: UpdateUserInput = {
      name: 'Updated Name',
    };

    updateMutation.mutate(
      { id, data: updateData },
      {
        onSuccess: () => {
          setSnackbar({
            open: true,
            message: 'User updated successfully',
            severity: 'success',
          });
        },
        onError: (error) => {
          setSnackbar({
            open: true,
            message: translateError(error),
            severity: 'error',
          });
        },
      }
    );
  };

  // Handle delete user
  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure?')) {
      deleteMutation.mutate(id, {
        onSuccess: () => {
          setSnackbar({
            open: true,
            message: 'User deleted successfully',
            severity: 'success',
          });
        },
        onError: (error) => {
          setSnackbar({
            open: true,
            message: translateError(error),
            severity: 'error',
          });
        },
      });
    }
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Loading state
  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  // Error state - Using translated error
  if (isError && error) {
    const { message, detail } = getTranslatedErrorWithDetail(error);
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        <Typography variant="body1">{message}</Typography>
        {detail && (
          <Typography variant="caption" display="block" sx={{ mt: 1 }}>
            {detail}
          </Typography>
        )}
      </Alert>
    );
  }

  return (
    <Box p={2}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Users List (with i18n Errors)</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreate}
          disabled={createMutation.isPending}
        >
          {createMutation.isPending ? 'Creating...' : 'Create User'}
        </Button>
      </Box>

      {/* Users List */}
      <List>
        {users.map((user) => (
          <ListItem
            key={user.id}
            secondaryAction={
              <Box>
                <IconButton
                  edge="end"
                  onClick={() => handleUpdate(user.id)}
                  disabled={updateMutation.isPending}
                  title="Edit"
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  edge="end"
                  onClick={() => handleDelete(user.id)}
                  disabled={deleteMutation.isPending}
                  title="Delete"
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            }
          >
            <ListItemText
              primary={user.name}
              secondary={user.email}
            />
          </ListItem>
        ))}
      </List>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
