import {
  Box,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Typography,
  CircularProgress,
  Paper,
  Container,
} from '@mui/material';
import { useForm } from '@tanstack/react-form';
import { useTranslation } from 'react-i18next';
import { useLogin } from '../hooks';
import { getLoginSchema } from '../schemas/auth.schema';
import type { LoginFormData } from '../schemas/auth.schema';
import { useTranslatedError } from '../../../shared/hooks';
import { useSnackbar } from '../../../shared/contexts';
import {
  LanguageSwitcher,
  ThemeToggle,
} from '../../../shared/components/layout';
import logo from '../../../assets/logo.png';

const REMEMBER_ME_KEY = 'rememberMe';
const SAVED_CREDENTIALS_KEY = 'savedCredentials';

interface SavedCredentials {
  identified: string;
  password: string;
}

export function LoginForm() {
  const { t } = useTranslation();
  const loginMutation = useLogin();
  const { translateError } = useTranslatedError();
  const { showSuccess, showError } = useSnackbar();
  const loginSchema = getLoginSchema(t);

  // Load saved credentials from localStorage
  const getSavedCredentials = (): SavedCredentials | null => {
    try {
      const saved = localStorage.getItem(SAVED_CREDENTIALS_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  };

  const savedCredentials = getSavedCredentials();
  const rememberMeChecked = localStorage.getItem(REMEMBER_ME_KEY) === 'true';

  const form = useForm({
    defaultValues: {
      identified: savedCredentials?.identified || '',
      password: savedCredentials?.password || '',
      rememberMe: rememberMeChecked,
    } as LoginFormData,
    onSubmit: async ({ value }) => {
      // Handle rememberMe logic
      if (value.rememberMe) {
        // Save credentials to localStorage
        localStorage.setItem(REMEMBER_ME_KEY, 'true');
        localStorage.setItem(
          SAVED_CREDENTIALS_KEY,
          JSON.stringify({
            identified: value.identified,
            password: value.password,
          })
        );
      } else {
        // Remove credentials from localStorage
        localStorage.removeItem(REMEMBER_ME_KEY);
        localStorage.removeItem(SAVED_CREDENTIALS_KEY);
      }

      loginMutation.mutate(value, {
        onSuccess: (data) => {
          const userName = data.user.firstName || data.user.email;
          showSuccess(t('auth.welcomeBack', { name: userName }));
        },
        onError: (error) => {
          showError(translateError(error));
        },
      });
    },
  });

  return (
    <Container maxWidth='sm'>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
          p: 2,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: '100%',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              display: 'flex',
              gap: 1,
            }}
          >
            <ThemeToggle />
            <LanguageSwitcher />
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <img
              src={logo}
              alt='Logo'
              style={{
                width: '150px',
                height: 'auto',
                objectFit: 'contain',
              }}
            />
          </Box>

          <Typography variant='h4' component='h1' gutterBottom align='center'>
            {t('auth.login')}
          </Typography>
          <Typography
            variant='body2'
            color='text.secondary'
            align='center'
            sx={{ mb: 2 }}
          >
            {t('app.title')}
          </Typography>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <form.Field
                name='identified'
                validators={{
                  onChange: loginSchema.shape.identified,
                }}
              >
                {(field) => (
                  <TextField
                    fullWidth
                    label={t('auth.identifier')}
                    type='text'
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    error={field.state.meta.errors.length > 0}
                    helperText={field.state.meta.errors[0]?.message?.toString()}
                    disabled={loginMutation.isPending}
                    autoComplete='username'
                  />
                )}
              </form.Field>

              <form.Field
                name='password'
                validators={{
                  onChange: loginSchema.shape.password,
                }}
              >
                {(field) => (
                  <TextField
                    fullWidth
                    label={t('auth.password')}
                    type='password'
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    error={field.state.meta.errors.length > 0}
                    helperText={field.state.meta.errors[0]?.message?.toString()}
                    disabled={loginMutation.isPending}
                  />
                )}
              </form.Field>

              <form.Field name='rememberMe'>
                {(field) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={field.state.value}
                        onChange={(e) => {
                          const isChecked = e.target.checked;
                          field.handleChange(isChecked);

                          // Immediately update localStorage when checkbox changes
                          if (!isChecked) {
                            localStorage.removeItem(REMEMBER_ME_KEY);
                            localStorage.removeItem(SAVED_CREDENTIALS_KEY);
                          } else {
                            localStorage.setItem(REMEMBER_ME_KEY, 'true');
                          }
                        }}
                        disabled={loginMutation.isPending}
                      />
                    }
                    label={t('auth.rememberMe')}
                  />
                )}
              </form.Field>

              <Button
                type='submit'
                variant='contained'
                size='large'
                fullWidth
                disabled={loginMutation.isPending}
                startIcon={
                  loginMutation.isPending && <CircularProgress size={20} />
                }
                loading={loginMutation.isPending}
                loadingPosition='start'
              >
                {loginMutation.isPending
                  ? t('auth.loggingIn')
                  : t('auth.login')}
              </Button>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}
