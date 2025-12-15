import { useQuery } from '@tanstack/react-query';
import { authQueries } from '../queries';

/**
 * Hook to get current user profile
 * Uses the same query options as router context
 * 
 * @example
 * const { data: user, isLoading } = useGetMe();
 */
export function useGetMe() {
  return useQuery(authQueries.profile());
}
