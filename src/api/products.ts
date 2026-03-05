import api from './axios';
import type { ApiResponse, Product } from '../types';

export const getAllProducts = () =>
  api.get<ApiResponse<Product[]>>('/products');

export const getProductById = (id: number, lang = 'es') =>
  api.get<ApiResponse<Product>>(`/products/${id}?lang=${lang}`);

export const getProductsByCategory = (category: string, lang = 'es') =>
  api.get<ApiResponse<Product[]>>(`/products/category/${category}?lang=${lang}`);

export const searchProducts = (name: string, lang = 'es') =>
  api.get<ApiResponse<Product[]>>(`/products/search?name=${name}&lang=${lang}`);