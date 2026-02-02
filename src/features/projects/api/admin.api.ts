import type { Project } from "../types/admin.types";

export const mockProjects: Project[] = [
  {
    id: "p-001",
    name: "Billing Refactor",
    status: "active",
    owner: "Alice Johnson",
    createdAt: "2025-01-12T09:32:00Z",
  },
  {
    id: "p-002",
    name: "Mobile Redesign",
    status: "paused",
    owner: "Bob Smith",
    createdAt: "2024-11-03T14:10:00Z",
  },
  {
    id: "p-003",
    name: "Auth Service Migration",
    status: "completed",
    owner: "Alice Johnson",
    createdAt: "2024-09-22T18:45:00Z",
  },
  {
    id: "p-004",
    name: "Analytics Dashboard",
    status: "active",
    owner: "Carlos Vega",
    createdAt: "2025-01-02T11:05:00Z",
  },
  {
    id: "p-005",
    name: "Search Performance",
    status: "active",
    owner: "Dana Li",
    createdAt: "2025-01-18T07:50:00Z",
  },
  {
    id: "p-006",
    name: "Notifications Cleanup",
    status: "completed",
    owner: "Bob Smith",
    createdAt: "2024-08-15T16:20:00Z",
  },
  {
    id: "p-007",
    name: "Feature Flag Rollout",
    status: "paused",
    owner: "Ethan Wright",
    createdAt: "2024-12-01T10:00:00Z",
  },
  {
    id: "p-008",
    name: "Payments Retry Logic",
    status: "active",
    owner: "Alice Johnson",
    createdAt: "2025-01-25T13:15:00Z",
  },
  {
    id: "p-009",
    name: "Legacy API Sunset",
    status: "completed",
    owner: "Carlos Vega",
    createdAt: "2024-10-10T08:30:00Z",
  },
  {
    id: "p-010",
    name: "Onboarding Flow",
    status: "active",
    owner: "Dana Li",
    createdAt: "2025-01-05T09:00:00Z",
  },
  {
    id: "p-011",
    name: "Audit Logging",
    status: "paused",
    owner: "Frank Moore",
    createdAt: "2024-12-15T17:40:00Z",
  },
  {
    id: "p-012",
    name: "Dark Mode Support",
    status: "completed",
    owner: "Bob Smith",
    createdAt: "2024-07-01T12:00:00Z",
  },
];

export const fetchProjectData = async (
  signal?: AbortSignal,
): Promise<Project[]> => {
  // const res = await fetch("/api/projects", { signal });

  // if (!res.ok) {
  //   console.log("we error");
  // }

  // const json = await res.json();

  // Validate JSON structure with zod here:

  // Return json...
  return mockProjects;
};
