import { axiosInstance } from '../../../core/api';
import { API_ENDPOINTS, STORAGE_KEYS } from '../../../shared/constants';
import type { LoginCredentials, LoginResponse, User } from '../types';
import type { ApiResponse } from '../../../shared/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const { data } = await axiosInstance.post<ApiResponse<LoginResponse>>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    
    if (data.data.accessToken) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.data.accessToken);
    }
    
    if (data.data.refreshToken) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, data.data.refreshToken);
    }
    
    if (data.data.user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data.data.user));
    }
    
    return data.data;
  },

  async logout(): Promise<void> {
    try {
      await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
    } finally {
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  },

  async getMe(): Promise<User> {
    const { data } = await axiosInstance.get<ApiResponse<User>>(
      API_ENDPOINTS.AUTH.ME
    );
    
    if (data.data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data.data));
    }
    
    return data.data;
  },

  getStoredUser(): User | null {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },
};
