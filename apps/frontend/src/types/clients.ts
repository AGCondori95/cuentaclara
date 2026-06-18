export type ProjectStatus = 'active' | 'paused' | 'completed' | 'archived';

export interface Client {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  projects?: Project[];
}

export interface Project {
  id: string;
  clientId: string;
  client?: Client;
  name: string;
  description: string | null;
  agreedAmount: number | null;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
}
