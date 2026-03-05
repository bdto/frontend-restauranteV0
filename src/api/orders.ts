import api from './axios';
import type { ApiResponse, OrderRequest, OrderResponse } from '../types';

export const createOrder = (data: OrderRequest, lang = 'es') =>
  api.post<ApiResponse<OrderResponse>>(`/orders?lang=${lang}`, data);

export const getMyOrders = (lang = 'es') =>
  api.get<ApiResponse<OrderResponse[]>>(`/orders/my-orders?lang=${lang}`);

export const getOrderById = (id: number, lang = 'es') =>
  api.get<ApiResponse<OrderResponse>>(`/orders/${id}?lang=${lang}`);

export const updateOrderStatus = (id: number, status: string, lang = 'es') =>
  api.put<ApiResponse<OrderResponse>>(`/orders/${id}/status?status=${status}&lang=${lang}`);

// SSE tracking - usa EventSource, no axios
export const trackOrder = (id: number): EventSource =>
  new EventSource(`http://localhost:8080/api/orders/track/${id}`);