import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersService } from '../services/users.service';
import { USERS_QUERY_KEYS } from './query-keys';
import type { ApiError } from '../../../shared/types/api.types';

/**
 * Hook to delete a user
 * @returns Mutation object with mutate function and states
 * 
 * @example
 * const { mutate, isPending } = useDeleteUser();
 * mutate(123); // Delete user with ID 123
 */
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, number>({
    mutationFn: (id: number) => usersService.deleteUser(id),
    onSuccess: (_data, id) => {
      // Remove specific user query from cache
      queryClient.removeQueries({ queryKey: USERS_QUERY_KEYS.DETAIL(id) });
      
      // Invalidate list queries to refetch
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.ALL });
    },
    onError: (error) => {
      console.error('Failed to delete user:', error);
    },
  });
}
