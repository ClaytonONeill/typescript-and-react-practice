export type ProjectStatus = "active" | "paused" | "completed";

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  owner: string;
  createdAt: string; // ISO 8601
}

export interface ProjectsResponse {
  data: Project[];
  total: number;
}
