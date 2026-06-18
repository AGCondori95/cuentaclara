import type { Project, ProjectStatus } from '@/types/clients.ts';
import { api } from '@/lib/api.ts';

export interface ProjectPayload {
  clientId: string;
  name: string;
  description?: string;
  agreedAmount?: number;
  status?: ProjectStatus;
}

export const projectsApi = {
  list: (clientId?: string) => {
    const qs = clientId ? `?clientId=${clientId}` : '';
    return api.get<Project[]>(`/projects${qs}`);
  },
  getOne: (id: string) => api.get<Project>(`/projects/${id}`),
  create: (payload: ProjectPayload) => api.post<Project>('/projects', payload, true),
  update: (id: string, payload: Partial<ProjectPayload>) =>
    api.patch<Project>(`/projects/${id}`, payload),
  remove: (id: string) => api.delete<void>(`/projects/${id}`),
};
