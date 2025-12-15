import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersService } from '../services/users.service';
import { USERS_QUERY_KEYS } from './query-keys';
import type { UpdateUserInput, User } from '../types/user.types';
import type { ApiError } from '../../../shared/types/api.types';

interface UpdateUserVariables {
  id: number;
  data: UpdateUserInput;
}

/**
 * Hook to update an existing user
 * @returns Mutation object with mutate function and states
 * 
 * @example
 * const { mutate, isPending } = useUpdateUser();
 * mutate({ id: 123, data: { name: "Jane Doe" } });
 */
export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation<User, ApiError, UpdateUserVariables, { previousUser: User | undefined }>({
    mutationFn: ({ id, data }: UpdateUserVariables) => usersService.updateUser(id, data),
    onMutate: async ({ id, data }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: USERS_QUERY_KEYS.DETAIL(id) });

      // Snapshot previous value for rollback
      const previousUser = queryClient.getQueryData<User>(USERS_QUERY_KEYS.DETAIL(id));

      // Optimistically update the cache
      queryClient.setQueryData(USERS_QUERY_KEYS.DETAIL(id), (old: User | undefined) => {
        if (!old) return old;
        return { ...old, ...data };
      });

      return { previousUser };
    },
    onError: (_error, { id }, context) => {
      // Rollback on error
      if (context?.previousUser) {
        queryClient.setQueryData(USERS_QUERY_KEYS.DETAIL(id), context.previousUser);
      }
      console.error('Failed to update user:', _error);
    },
    onSettled: (_data, _error, { id }) => {
      // Refetch to ensure cache is in sync
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.DETAIL(id) });
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.LIST });
    },
  });
}
