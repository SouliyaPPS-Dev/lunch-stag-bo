import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authService } from '../services/auth.service';
import { authKeys } from './query-keys';
import { handleApiError } from '../../../shared/utils';
import type { LoginCredentials } from '../types';

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.me(), data.user);
      navigate({ to: '/admin/dashboard' });
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      console.error('Login failed:', errorMessage);
      throw error;
    },
  });
}
