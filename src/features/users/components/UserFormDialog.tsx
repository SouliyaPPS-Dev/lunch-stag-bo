import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  MenuItem,
} from '@mui/material';
import { useForm } from '@tanstack/react-form';
import { useTranslation } from 'react-i18next';
import type { User } from '../types/user.types';

interface ExtendedUser extends User {
  phone?: string;
  dob?: string;
  gender?: string;
}

interface UserFormData {
  name: string;
  email: string;
  password?: string;
  phone?: string;
  dob?: string;
  gender?: string;
}

interface UserFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UserFormData) => void;
  user?: ExtendedUser | null;
  isLoading?: boolean;
}

export function UserFormDialog({
  open,
  onClose,
  onSubmit,
  user,
  isLoading = false,
}: UserFormDialogProps) {
  const { t } = useTranslation();
  const isEditMode = !!user;

  const form = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      password: '',
      phone: user?.phone || '',
      dob: user?.dob || '',
      gender: user?.gender || '',
    },
    onSubmit: async ({ value }) => {
      const submitData: UserFormData = { ...value };
      if (isEditMode && !submitData.password) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...rest } = submitData;
        onSubmit(rest);
      } else {
        onSubmit(submitData);
      }
    },
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth='sm' fullWidth>
      <DialogTitle>
        {isEditMode ? t('users.editUser') : t('users.createUser')}
      </DialogTitle>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <form.Field name='name'>
              {(field) => (
                <TextField
                  label={t('users.name')}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors[0]}
                  fullWidth
                  required
                />
              )}
            </form.Field>

            <form.Field name='email'>
              {(field) => (
                <TextField
                  label={t('users.email')}
                  type='email'
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors[0]}
                  fullWidth
                  required
                />
              )}
            </form.Field>

            {!isEditMode && (
              <form.Field name='password'>
                {(field) => (
                  <TextField
                    label={t('users.password')}
                    type='password'
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    error={field.state.meta.errors.length > 0}
                    helperText={field.state.meta.errors[0]}
                    fullWidth
                    required
                  />
                )}
              </form.Field>
            )}

            <form.Field name='phone'>
              {(field) => (
                <TextField
                  label={t('users.phone')}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors[0]}
                  fullWidth
                />
              )}
            </form.Field>

            <form.Field name='dob'>
              {(field) => (
                <TextField
                  label={t('users.dob')}
                  type='date'
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors[0]}
                  fullWidth
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              )}
            </form.Field>

            <form.Field name='gender'>
              {(field) => (
                <TextField
                  label={t('users.gender')}
                  select
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors.length > 0}
                  helperText={field.state.meta.errors[0]}
                  fullWidth
                >
                  <MenuItem value=''>{t('users.selectGender')}</MenuItem>
                  <MenuItem value='Male'>{t('users.male')}</MenuItem>
                  <MenuItem value='Female'>{t('users.female')}</MenuItem>
                </TextField>
              )}
            </form.Field>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color='inherit' disabled={isLoading}>
            {t('common.cancel')}
          </Button>
          <Button type='submit' variant='contained' disabled={isLoading}>
            {isLoading
              ? t('common.saving')
              : isEditMode
                ? t('common.update')
                : t('common.create')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
