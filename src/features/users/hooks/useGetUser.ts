import { useQuery } from '@tanstack/react-query';
import { usersService } from '../services/users.service';
import { USERS_QUERY_KEYS } from './query-keys';
import type { QuerySingleReturn } from '../../../shared/types/api.types';
import type { User } from '../types/user.types';

/**
 * Hook to fetch single user by ID
 * @param userId - User ID to fetch
 * @returns User object with loading and error states
 * 
 * @example
 * const { user, isLoading, error } = useGetUser(123);
 */
export function useGetUser(userId: number | undefined): QuerySingleReturn<User, 'user'> {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: USERS_QUERY_KEYS.DETAIL(userId!),
    queryFn: () => usersService.getUser(userId!),
    enabled: !!userId && userId > 0,
  });

  return {
    user: data || null,
    isLoading,
    error: (error as unknown) as import('../../../shared/types/api.types').ApiError | null,
    isError,
  };
}
