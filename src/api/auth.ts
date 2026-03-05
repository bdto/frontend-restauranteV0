import api from './axios';
import type { ApiResponse, LoginRequest, LoginResponse, RegisterRequest, RecoverPasswordRequest } from '../types';

export const login = (data: LoginRequest, lang = 'es') =>
  api.post<ApiResponse<LoginResponse>>(`/auth/login?lang=${lang}`, data);

export const register = (data: RegisterRequest, lang = 'es') =>
  api.post<ApiResponse<LoginResponse>>(`/auth/register?lang=${lang}`, data);

export const recoverPassword = (data: RecoverPasswordRequest, lang = 'es') =>
  api.post<ApiResponse<string>>(`/auth/recover-password?lang=${lang}`, data);