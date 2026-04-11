/** Generic API envelope returned by the FastAPI backend */
export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T;
}

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  is_active: boolean;
  is_admin: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
}

/** Shape returned by /api/auth/login and /api/auth/me */
export interface AuthResponse {
  user: User;
  token: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
