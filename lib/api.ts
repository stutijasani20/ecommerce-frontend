/**
 * Centralised API layer — all calls target FastAPI on port 8000.
 * Base URL comes from NEXT_PUBLIC_API_URL (env) → lib/axios.ts.
 */
import apiClient from './axios';
import type { User, LoginRequest, RegisterRequest } from '@/types/auth';
import type {
  Product,
  Cart,
  Order,
  CreateOrderRequest,
  CreateProductRequest,
  UpdateProductRequest,
  OrderStatus,
  ProductFilters,
  PaginatedResponse,
} from '@/types/api';

// FastAPI token shape from /auth/login
export interface TokenResponse {
  access_token: string;
  token_type: string;
}

// Auth
export const authApi = {
  login: (data: LoginRequest) => {
    const form = new URLSearchParams();
    form.append('username', data.email);
    form.append('password', data.password);
    return apiClient.post<TokenResponse>('/auth/login', form.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
  },

  register: (data: RegisterRequest) =>
    apiClient.post<User>('/auth/register', {
      ...data,
      is_active: true,
      is_admin: false,
    }),

  me: () => apiClient.get<User>('/users/me'),
};

// Products — trailing slash required by FastAPI
export const productsApi = {
  getAll: (filters?: ProductFilters) =>
    apiClient.get<PaginatedResponse<Product>>('/products/', { params: filters }),

  getOne: (id: string) =>
    apiClient.get<Product>(`/products/${id}`),

  search: (query: string, filters?: Omit<ProductFilters, 'search'>) =>
    apiClient.get<PaginatedResponse<Product>>('/products/', {
      params: { ...filters, search: query },
    }),

  getByCategory: (category: string, filters?: Omit<ProductFilters, 'category'>) =>
    apiClient.get<PaginatedResponse<Product>>('/products/', {
      params: { ...filters, category },
    }),

  create: (data: CreateProductRequest) =>
    apiClient.post<Product>('/products/', data),

  update: (id: string, data: UpdateProductRequest) =>
    apiClient.put<Product>(`/products/${id}`, data),

  remove: (id: string) =>
    apiClient.delete(`/products/${id}`),
};

// Cart — POST /cart/ to add, PATCH /cart/{item_id} to update
export const cartApi = {
  get: () =>
    apiClient.get<Cart>('/cart/'),

  addItem: (productId: string, quantity: number) =>
    apiClient.post<Cart>('/cart/', { product_id: productId, quantity }),

  updateItem: (itemId: string, quantity: number) =>
    apiClient.patch<Cart>(`/cart/${itemId}`, { quantity }),

  removeItem: (itemId: string) =>
    apiClient.delete<Cart>(`/cart/${itemId}`),

  clear: () =>
    apiClient.delete<Cart>('/cart/'),
};

// Orders — only checkout (POST) and get-by-id (GET) exist in the current API
export const ordersApi = {
  getOne: (id: string) =>
    apiClient.get<Order>(`/orders/${id}`),

  create: (data: CreateOrderRequest) =>
    apiClient.post<Order>('/orders/checkout', data),

  /** Admin: update shipment / order status */
  updateStatus: (id: string, status: OrderStatus) =>
    apiClient.patch<Order>(`/orders/${id}`, { status }),
};
