import { authApi, type LoginPayload, type RegisterPayload } from '@/features/auth/auth.api.ts';
import type { User } from '@/types/auth.ts';

const TOKEN_KEY = 'cc_token';

export function saveSession(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return !!localStorage.getItem(TOKEN_KEY);
}

export async function login(payload: LoginPayload): Promise<User> {
  const { accessToken, user } = await authApi.login(payload);
  saveSession(accessToken);
  return user;
}

export async function register(payload: RegisterPayload): Promise<User> {
  const { accessToken, user } = await authApi.register(payload);
  saveSession(accessToken);
  return user;
}

export function logout(): void {
  clearSession();
}
