import { create } from 'zustand';
import apiClient, { setAuthToken, registerUnauthorizedHandler } from '@/lib/axios';
import type { User, AuthState, LoginRequest, RegisterRequest, ApiResponse } from '@/types/auth';
import type { TokenResponse } from '@/lib/api';

export const INACTIVITY_TIMEOUT_MS = 60 * 60 * 1000; // 60 minutes

const TOKEN_KEY = 'gm_auth_token';

// ─── localStorage helpers (safe for SSR) ─────────────────────────────────────
function persistToken(token: string) {
  if (typeof window !== 'undefined') localStorage.setItem(TOKEN_KEY, token);
}
function getPersistedToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}
function clearPersistedToken() {
  if (typeof window !== 'undefined') localStorage.removeItem(TOKEN_KEY);
}

// ─── Store interface ──────────────────────────────────────────────────────────
interface AuthStore extends AuthState {
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  /** Restore session on page load — reads token from localStorage, validates with /users/me */
  checkAuth: () => Promise<void>;
  /** Sign in → FastAPI /auth/login (form-encoded OAuth2). Returns the user so the caller can redirect based on is_admin. */
  login: (data: LoginRequest) => Promise<User>;
  /** Register → FastAPI /auth/register */
  register: (data: RegisterRequest) => Promise<void>;
  /** Clear token from memory + localStorage */
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => {
  // Register the 401 handler once so the axios interceptor can trigger logout
  // + redirect without importing this store (avoids circular deps).
  registerUnauthorizedHandler(() => {
    clearPersistedToken();
    setAuthToken(null);
    set({ user: null, isAuthenticated: false, isLoading: false });
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  });

  return {
    user: null,
    isAuthenticated: false,
    isLoading: true,

    setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
    setLoading: (isLoading) => set({ isLoading }),

    // ── checkAuth: called on every page load ─────────────────────────────────
    checkAuth: async () => {
      set({ isLoading: true });
      const token = getPersistedToken();
      if (!token) {
        set({ user: null, isAuthenticated: false, isLoading: false });
        return;
      }
      try {
        setAuthToken(token); // hydrate interceptor before the request
        const { data: envelope } = await apiClient.get<ApiResponse<User>>('/users/me');
        const user = envelope.data;
        set({ user, isAuthenticated: true, isLoading: false });
      } catch {
        clearPersistedToken();
        setAuthToken(null);
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    },

    // ── login ─────────────────────────────────────────────────────────────────
    login: async ({ email, password }) => {
      // FastAPI OAuth2PasswordRequestForm needs form-encoded body
      const form = new URLSearchParams();
      form.append('username', email);
      form.append('password', password);

      const { data: tokenData } = await apiClient.post<TokenResponse>(
        '/auth/login',
        form.toString(),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
      );

      setAuthToken(tokenData.access_token);
      persistToken(tokenData.access_token);

      const { data: envelope } = await apiClient.get<ApiResponse<User>>('/users/me');
      const user = envelope.data;
      set({ user, isAuthenticated: true, isLoading: false });
      return user;
    },

    // ── register ──────────────────────────────────────────────────────────────
    register: async ({ email, password, full_name }) => {
      await apiClient.post<User>('/auth/register', {
        email,
        password,
        full_name,
        is_active: true,
        is_admin: false,
      });
      // No auto-login — caller redirects to /login
    },

    // ── logout ────────────────────────────────────────────────────────────────
    logout: async () => {
      clearPersistedToken();
      setAuthToken(null);
      set({ user: null, isAuthenticated: false, isLoading: false });
    },
  };
});
