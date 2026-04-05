import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// ─── Token registry ───────────────────────────────────────────────────────────
// A lightweight module-level store so the axios interceptor can read/write the
// JWT without importing Zustand (which would create a circular dependency).
let _authToken: string | null = null;
let _onUnauthorized: (() => void) | null = null;

export function setAuthToken(token: string | null): void {
  _authToken = token;
}

export function getAuthToken(): string | null {
  return _authToken;
}

/** Called by authStore to register its logout + redirect handler. */
export function registerUnauthorizedHandler(fn: () => void): void {
  _onUnauthorized = fn;
}

// ─── Axios instance ───────────────────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15_000,
});

// ─── Request interceptor: attach JWT ─────────────────────────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = _authToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// ─── Response interceptor: normalised error handling ─────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ detail?: string | Array<{ msg: string }> }>) => {
    const status = error.response?.status;

    if (status === 401) {
      // Clear in-memory token
      _authToken = null;
      // Delegate logout + redirect to the auth store handler (if registered)
      if (_onUnauthorized) {
        _onUnauthorized();
      } else if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }

    // Normalise the error message from FastAPI's detail field
    const rawDetail = error.response?.data?.detail;
    const message =
      typeof rawDetail === 'string'
        ? rawDetail
        : Array.isArray(rawDetail)
          ? rawDetail[0]?.msg ?? 'An error occurred'
          : error.message;

    // Attach a human-readable message so callers can use `err.message` directly
    error.message = message;
    return Promise.reject(error);
  },
);

export default apiClient;
