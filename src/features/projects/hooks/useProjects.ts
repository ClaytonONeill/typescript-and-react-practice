// Modules
import { useState, useEffect, useMemo } from "react";

// Types
import type { Project, ProjectStatus } from "../types/admin.types";

// Services
import { fetchProjectData } from "../api/admin.api";

type SortKey = "name" | "createdAt";
type SortDirection = "asc" | "desc";

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<ProjectStatus | null>(null);
  const [ownerFilter, setOwnerFilter] = useState("");
  const [sort, setSort] = useState<SortState | null>(null);
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 10;

  useEffect(() => {
    const abortController = new AbortController();

    async function loadProjects() {
      try {
        const data = await fetchProjectData(abortController.signal);

        setProjects(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError("Failed to load projects");
      } finally {
        setLoading(false);
      }
    }
    loadProjects();

    return () => {
      abortController.abort("Project page unmounting");
    };
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (statusFilter && project.status !== statusFilter) {
        return false;
      }

      if (
        ownerFilter &&
        !project.owner.toLowerCase().includes(ownerFilter.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  }, [projects, statusFilter, ownerFilter]);

  const sortedProjects = useMemo(() => {
    if (!sort) return filteredProjects;

    return [...filteredProjects].sort((a, b) => {
      const aValue = a[sort.key];
      const bValue = b[sort.key];

      if (sort.direction === "asc") {
        return aValue.localeCompare(bValue);
      }

      return bValue.localeCompare(aValue);
    });
  }, [filteredProjects, sort]);

  const total = sortedProjects.length;

  const paginatedProjects = useMemo(() => {
    const startIndex = (page - 1) * PAGE_SIZE;
    return sortedProjects.slice(startIndex, startIndex + PAGE_SIZE);
  }, [sortedProjects, page]);

  // Reset page when filters or sorting change
  useEffect(() => {
    setPage(1);
  }, [statusFilter, ownerFilter, sort]);

  return {
    projects: paginatedProjects,
    total,
    page,
    pageSize: PAGE_SIZE,
    loading,
    error,

    statusFilter,
    setStatusFilter,

    ownerFilter,
    setOwnerFilter,

    sort,
    setSort,

    setPage,
  };
}
