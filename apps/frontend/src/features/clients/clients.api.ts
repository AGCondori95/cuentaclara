import { api } from '@/lib/api.ts';
import type { Client } from '@/types/clients.ts';

export interface ClientPayload {
  name: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export const clientsApi = {
  list: () => api.get<Client[]>('/clients'),
  getOne: (id: string) => api.get<Client>(`/clients/${id}`),
  create: (payload: ClientPayload) => api.post<Client>('/clients', payload, true),
  update: (id: string, payload: Partial<ClientPayload>) =>
    api.patch<Client>(`/clients/${id}`, payload),
  remove: (id: string) => api.delete<void>(`/clients/${id}`),
};
