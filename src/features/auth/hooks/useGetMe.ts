import { useQuery } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { authKeys } from './query-keys';

export function useGetMe() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: () => authService.getMe(),
    enabled: authService.isAuthenticated(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}
