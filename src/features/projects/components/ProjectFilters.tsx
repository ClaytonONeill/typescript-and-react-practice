import type { ProjectStatus } from "../types/admin.types";

interface ProjectFiltersProps {
  status: ProjectStatus | null;
  onStatusChange: (status: ProjectStatus | null) => void;
  owner: string;
  onOwnerChange: (owner: string) => void;
}

const STATUS_OPTIONS: ProjectStatus[] = ["active", "paused", "completed"];

export default function ProjectFilters({
  status,
  onStatusChange,
  owner,
  onOwnerChange,
}: ProjectFiltersProps) {
  return (
    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end">
      {/* Status Filter */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="status-filter"
          className="text-sm font-medium text-gray-700"
        >
          Status
        </label>
        <select
          id="status-filter"
          value={status ?? ""}
          onChange={(e) =>
            onStatusChange(
              e.target.value === "" ? null : (e.target.value as ProjectStatus),
            )
          }
          className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand focus:ring-brand"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Owner Filter */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="owner-filter"
          className="text-sm font-medium text-gray-700"
        >
          Owner
        </label>
        <input
          id="owner-filter"
          type="text"
          value={owner}
          onChange={(e) => onOwnerChange(e.target.value)}
          placeholder="Filter by owner name"
          className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand focus:ring-brand"
        />
      </div>
    </div>
  );
}
