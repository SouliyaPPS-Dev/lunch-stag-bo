import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { authService } from '../services/auth.service';
import { authKeys } from './query-keys';
import { handleApiError } from '../../../shared/utils';

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: authKeys.all });
      queryClient.clear();
      navigate({ to: '/login' });
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      console.error('Logout failed:', errorMessage);
      queryClient.removeQueries({ queryKey: authKeys.all });
      queryClient.clear();
      navigate({ to: '/login' });
    },
  });
}
