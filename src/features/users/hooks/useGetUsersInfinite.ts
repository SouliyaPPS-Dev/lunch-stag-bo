import { useInfiniteQuery } from '@tanstack/react-query';
import { usersService } from '../services/users.service';
import { USERS_QUERY_KEYS } from './query-keys';
import type { ApiError, InfiniteQueryReturn, PaginatedResponse } from '../../../shared/types/api.types';
import type { User } from '../types/user.types';

/**
 * Hook to fetch users with infinite scroll/pagination (Token-based)
 * @param limit - Number of items per page
 * @returns Users list with pagination controls
 * 
 * @example
 * const { users, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetUsersInfinite(20);
 */
type UsersPage = PaginatedResponse<User, 'users'>;

export function useGetUsersInfinite(limit: number = 20): InfiniteQueryReturn<User, 'users'> {
  const {
    data,
    isLoading,
    error,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
  } = useInfiniteQuery<UsersPage, ApiError>({
    queryKey: [...USERS_QUERY_KEYS.INFINITE, limit],
    queryFn: ({ pageParam }) =>
      usersService.getUsersPaginated({
        limit,
        pageToken: typeof pageParam === 'string' ? pageParam : undefined
      }),
    initialPageParam: undefined as string | number | undefined,
    getNextPageParam: (lastPage) => lastPage.nextPageToken ?? undefined,
  });

  // Flatten all pages into single array
  const users = data?.pages.flatMap((page) => page.users) ?? [];

  return {
    users,
    isLoading,
    error: error ?? null,
    isError,
    fetchNextPage,
    hasNextPage: hasNextPage ?? false,
    isFetchingNextPage,
    isFetching,
  };
}
