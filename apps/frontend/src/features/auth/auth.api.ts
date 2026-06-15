import { api } from '@/lib/api';
import type { AuthResponse, User } from '@/types/auth.ts';

export interface RegisterPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  taxRegime?: 'monotributo' | 'responsable_inscripto';
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const authApi = {
  register: (payload: RegisterPayload) => api.post<AuthResponse>('/auth/register', payload),
  login: (payload: LoginPayload) => api.post<AuthResponse>('/auth/login', payload),
  me: () => api.get<User>('/auth/me'),
};
