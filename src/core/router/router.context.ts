import type { QueryClient } from '@tanstack/react-query';
import type { User } from '../../features/auth/types';

/**
 * Router context interface
 * Available in all routes via context parameter
 */
export interface RouterContext {
  auth: {
    isAuthenticated: boolean;
    user: User | null;
  };
  queryClient: QueryClient;
}
