import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authService } from '../services/auth.service';
import { authKeys } from './query-keys';
import { handleApiError } from '../../../shared/utils';

/**
 * Hook to handle user logout
 * Clears all auth-related cache and navigates to login
 * 
 * @example
 * const { mutate: logout, isPending } = useLogout();
 * logout();
 */
export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      // Clear all auth queries including profile
      queryClient.removeQueries({ queryKey: authKeys.all });
      queryClient.clear();
      navigate({ to: '/login' });
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      console.error('Logout failed:', errorMessage);
      // Clear cache even on error to ensure clean state
      queryClient.removeQueries({ queryKey: authKeys.all });
      queryClient.clear();
      navigate({ to: '/login' });
    },
  });
}
