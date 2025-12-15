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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import {
  useGetUsers,
  useGetUser,
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
} from '../hooks';
import { getErrorMessage } from '../../../shared/utils';
import type { CreateUserInput, UpdateUserInput } from '../types/user.types';

/**
 * Example component demonstrating TanStack Query patterns
 * Shows: List query, Single query, Create/Update/Delete mutations
 */
export function UsersListExample() {
  const [selectedUserId, setSelectedUserId] = useState<number | undefined>();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Query hooks - List
  const { users, isLoading: isLoadingList, error: listError } = useGetUsers({ limit: 10 });

  // Query hooks - Single (conditional)
  const { user: selectedUser, isLoading: isLoadingUser } = useGetUser(selectedUserId);

  // Mutation hooks
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  const handleCreate = (data: CreateUserInput) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setIsCreateDialogOpen(false);
      },
    });
  };

  const handleUpdate = (id: number, data: UpdateUserInput) => {
    updateMutation.mutate(
      { id, data },
      {
        onSuccess: () => {
          setIsEditDialogOpen(false);
          setSelectedUserId(undefined);
        },
      }
    );
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteMutation.mutate(id);
    }
  };

  // Loading state
  if (isLoadingList) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  // Error state
  if (listError) {
    return (
      <Alert severity="error" sx={{ m: 2 }}>
        {getErrorMessage(listError)}
      </Alert>
    );
  }

  return (
    <Box p={2}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Users List</Typography>
        <Button variant="contained" onClick={() => setIsCreateDialogOpen(true)}>
          Create User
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
                  onClick={() => {
                    setSelectedUserId(user.id);
                    setIsEditDialogOpen(true);
                  }}
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  edge="end"
                  onClick={() => handleDelete(user.id)}
                  disabled={deleteMutation.isPending}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            }
          >
            <ListItemText primary={user.name} secondary={user.email} />
          </ListItem>
        ))}
      </List>

      {/* Selected User Details */}
      {selectedUserId && !isEditDialogOpen && (
        <Box mt={2} p={2} border={1} borderColor="divider" borderRadius={1}>
          <Typography variant="h6">Selected User Details</Typography>
          {isLoadingUser ? (
            <CircularProgress size={20} />
          ) : selectedUser ? (
            <Box>
              <Typography>ID: {selectedUser.id}</Typography>
              <Typography>Name: {selectedUser.name}</Typography>
              <Typography>Email: {selectedUser.email}</Typography>
              <Typography>Role: {selectedUser.role || 'N/A'}</Typography>
            </Box>
          ) : (
            <Typography color="error">User not found</Typography>
          )}
        </Box>
      )}

      {/* Create Dialog - Example only, implement proper form */}
      <Dialog open={isCreateDialogOpen} onClose={() => setIsCreateDialogOpen(false)}>
        <DialogTitle>Create User</DialogTitle>
        <DialogContent>
          <Typography variant="caption" color="text.secondary">
            This is a simplified example. Implement proper form with validation.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsCreateDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={() =>
              handleCreate({
                name: 'New User',
                email: 'newuser@example.com',
                password: 'password123',
              })
            }
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? 'Creating...' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog - Example only */}
      <Dialog open={isEditDialogOpen} onClose={() => setIsEditDialogOpen(false)}>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <Typography variant="caption" color="text.secondary">
            This is a simplified example. Implement proper form with validation.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={() =>
              selectedUserId &&
              handleUpdate(selectedUserId, {
                name: 'Updated Name',
              })
            }
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending ? 'Updating...' : 'Update'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
