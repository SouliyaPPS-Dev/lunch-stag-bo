/**
 * Query Keys for Users Feature
 * Following TanStack Query best practices for cache management
 */
export const USERS_QUERY_KEYS = {
  ALL: ['users'] as const,
  LIST: ['users', 'list'] as const,
  INFINITE: ['users', 'infinite'] as const,
  DETAIL: (id: number) => ['users', 'detail', id] as const,
  SEARCH: (query: string) => ['users', 'search', query] as const,
} as const;
