export type ProjectId = string;

export interface Project {
  id: ProjectId;
  name: string;
  description?: string | null;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

