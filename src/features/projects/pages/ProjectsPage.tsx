// Hooks
import { useProjects } from "../hooks/useProjects";

// Components
import ProjectFilters from "../components/ProjectFilters";
import ProjectTable from "../components/ProjectTable";
import Pagination from "../components/Pagination";

export default function ProjectsPage() {
  const {
    projects,
    total,
    page,
    pageSize,
    setPage,
    statusFilter,
    setStatusFilter,
    ownerFilter,
    setOwnerFilter,
    sort,
    setSort,
    loading,
    error,
  } = useProjects();

  if (loading) {
    return (
      <div className="mt-6 text-center text-gray-500">Loading projects...</div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 text-center text-red-500">
        {error}{" "}
        <button
          onClick={() => window.location.reload()}
          className="ml-2 text-blue-600 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Filters */}
      <ProjectFilters
        status={statusFilter}
        onStatusChange={setStatusFilter}
        owner={ownerFilter}
        onOwnerChange={setOwnerFilter}
      />

      {/* Table */}
      <ProjectTable projects={projects} sort={sort} onSortChange={setSort} />

      {/* Pagination */}
      {total > 0 && (
        <Pagination
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
