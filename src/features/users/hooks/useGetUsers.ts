import { useQuery } from '@tanstack/react-query';
import { usersService } from '../services/users.service';
import { USERS_QUERY_KEYS } from './query-keys';
import type { QueryListReturn } from '../../../shared/types/api.types';
import type { User } from '../types/user.types';
import type { PaginationParams } from '../../../shared/types/api.types';

/**
 * Hook to fetch list of users
 * @param params - Optional pagination and filter parameters
 * @returns Users list with loading and error states
 * 
 * @example
 * const { users, isLoading, error } = useGetUsers({ limit: 10 });
 */
export function useGetUsers(params?: PaginationParams): QueryListReturn<User, 'users'> {
  const { data, isLoading, error, isError } = useQuery({
    queryKey: [...USERS_QUERY_KEYS.LIST, params],
    queryFn: () => usersService.getUsers(params),
  });

  return {
    users: data?.users || [],
    isLoading,
    error: error as any,
    isError,
  };
}
