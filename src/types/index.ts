// Mapea a ApiResponse<T>
export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

// Mapea a LoginRequest
export interface LoginRequest {
  username: string;
  password: string;
}

// Mapea a RegisterRequest
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

// Mapea a RecoverPasswordRequest
export interface RecoverPasswordRequest {
  email: string;
  newPassword: string;
}

// Mapea a LoginResponse
export interface LoginResponse {
  token: string;
  username: string;
  role: string;
  message: string;
}

// Mapea a Product (modelo)
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  available: boolean;
  createdAt: string;
}

// Mapea a OrderRequest
export interface OrderRequest {
  productId: number;
  quantity: number;
}

// Mapea a OrderResponse
export interface OrderResponse {
  id: number;
  userId: number;
  productId: number;
  productName: string;
  quantity: number;
  total: number;
  status: 'EN_PREPARACION' | 'EN_CAMINO' | 'ENTREGADO';
  createdAt: string;
  updatedAt: string;
}

// Mapea a OrderStatus enum
export type OrderStatus = 'EN_PREPARACION' | 'EN_CAMINO' | 'ENTREGADO';

export interface AuthUser {
  token: string;
  username: string;
  role: string;
}