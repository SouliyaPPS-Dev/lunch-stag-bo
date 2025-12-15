import { axiosInstance as apiClient } from '../../../core/api';
import type { 
  ListResponse, 
  PaginatedResponse, 
  SingleResponse,
  PaginationParams 
} from '../../../shared/types/api.types';
import type { User, CreateUserInput, UpdateUserInput } from '../types/user.types';

/**
 * Users API Service
 * Handles all HTTP requests for user management
 */
export const usersService = {
  /**
   * Get list of users
   * @param params - Pagination and filter parameters
   * @returns Promise with users list response
   */
  getUsers: async (params?: PaginationParams): Promise<ListResponse<User, 'users'>> => {
    const response = await apiClient.get<ListResponse<User, 'users'>>('/users', { params });
    return response.data;
  },

  /**
   * Get paginated users (token-based)
   * @param params - Pagination parameters with optional token
   * @returns Promise with paginated users response
   */
  getUsersPaginated: async (
    params?: PaginationParams & { pageToken?: string }
  ): Promise<PaginatedResponse<User, 'users'>> => {
    const response = await apiClient.get<PaginatedResponse<User, 'users'>>('/users/paginated', { 
      params 
    });
    return response.data;
  },

  /**
   * Get single user by ID
   * @param id - User ID
   * @returns Promise with user object
   */
  getUser: async (id: number): Promise<SingleResponse<User>> => {
    const response = await apiClient.get<SingleResponse<User>>(`/users/${id}`);
    return response.data;
  },

  /**
   * Create new user
   * @param data - User creation data
   * @returns Promise with created user
   */
  createUser: async (data: CreateUserInput): Promise<SingleResponse<User>> => {
    const response = await apiClient.post<SingleResponse<User>>('/users', data);
    return response.data;
  },

  /**
   * Update existing user
   * @param id - User ID
   * @param data - User update data
   * @returns Promise with updated user
   */
  updateUser: async (id: number, data: UpdateUserInput): Promise<SingleResponse<User>> => {
    const response = await apiClient.put<SingleResponse<User>>(`/users/${id}`, data);
    return response.data;
  },

  /**
   * Delete user
   * @param id - User ID
   * @returns Promise with void
   */
  deleteUser: async (id: number): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};
