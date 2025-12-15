export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
}

export interface LoginCredentials {
  identified: string;  // Can be email or phone
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
