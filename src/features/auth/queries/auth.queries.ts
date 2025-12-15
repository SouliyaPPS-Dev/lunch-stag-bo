import { queryOptions } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { authKeys } from '../hooks/query-keys';
import type { User } from '../types';

/**
 * Auth query options for TanStack Query
 * Used with ensureQueryData in router beforeLoad hooks
 */
export const authQueries = {
  /**
   * Query options for fetching current user profile
   * Returns null if not authenticated or if token is invalid
   * 
   * @example
   * // In route beforeLoad
   * const user = await context.queryClient.ensureQueryData(authQueries.profile());
   */
  profile: () =>
    queryOptions({
      queryKey: authKeys.profile(),
      queryFn: async (): Promise<User | null> => {
        try {
          // Check if token exists before making API request
          if (!authService.isAuthenticated()) {
            return null;
          }
          
          // Fetch user profile from API
          const user = await authService.getMe();
          return user;
        } catch (error) {
          // If profile fetch fails (401, 403, network error, etc.)
          // Return null to indicate user is not authenticated
          console.error('Failed to fetch user profile:', error);
          return null;
        }
      },
      // Cache for 5 minutes - balance between freshness and performance
      staleTime: 1000 * 60 * 5,
      // Keep in cache for 10 minutes after becoming unused
      gcTime: 1000 * 60 * 10,
      // Don't retry on auth failures - fail fast
      retry: false,
      // Revalidate when user returns to tab
      refetchOnWindowFocus: true,
      // Revalidate when network reconnects
      refetchOnReconnect: true,
    }),
};
