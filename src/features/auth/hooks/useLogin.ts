import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authService } from '../services/auth.service';
import { authKeys } from './query-keys';
import type { LoginCredentials, LoginResponse } from '../types';
import type { ApiError } from '../../../shared/types/api.types';

/**
 * Hook to handle user login
 * @returns Mutation object with mutate function and states
 * 
 * @example
 * const { mutate, isPending, isError, error } = useLogin();
 * mutate({ identified: "user@example.com", password: "password" });
 */
export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation<LoginResponse, ApiError, LoginCredentials>({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      // Update auth profile cache with logged-in user
      queryClient.setQueryData(authKeys.profile(), data.user);
      
      // Navigate to dashboard after successful login
      navigate({ to: '/admin/dashboard' });
    },
    onError: (error) => {
      console.error('Login failed:', error);
    },
  });
}
