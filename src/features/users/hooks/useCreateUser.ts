import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersService } from '../services/users.service';
import { USERS_QUERY_KEYS } from './query-keys';
import type { CreateUserInput, User } from '../types/user.types';
import type { ApiError } from '../../../shared/types/api.types';

/**
 * Hook to create a new user
 * @returns Mutation object with mutate function and states
 * 
 * @example
 * const { mutate, isPending, isError, error } = useCreateUser();
 * mutate({ name: "John", email: "john@example.com", password: "secret" });
 */
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation<User, ApiError, CreateUserInput>({
    mutationFn: (data: CreateUserInput) => usersService.createUser(data),
    onSuccess: () => {
      // Invalidate all user queries to refetch fresh data
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.ALL });
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
    },
  });
}
