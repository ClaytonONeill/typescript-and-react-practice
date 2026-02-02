// Types
import type { Course } from "../types/courses.types";

interface CoursesTableProps {
  tableData: Course[];
}

export default function CoursesTable({ tableData }: CoursesTableProps) {
  return (
    <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
      <table className="w-full text-sm text-left rtl:text-right text-body">
        <thead className="bg-neutral-secondary-soft border-b border-default">
          <th scope="col" className="px-6 py-3 font-medium">
            Title
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Instructor
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Status
          </th>
          <th scope="col" className="px-6 py-3 font-medium">
            Created At
          </th>
        </thead>
        <tbody>
          {tableData.map(({ id, title, instructor, status, createdAt }) => (
            <tr
              key={id}
              className="odd:bg-neutral-primary even:bg-neutral-secondary-soft border-b border-default"
            >
              <th
                scope="row"
                className="px-6 py-4 font-large text-heading whitespace-nowrap"
              >
                {title}
              </th>
              <td className="px-6 py-4">{instructor}</td>
              <td className="px-6 py-4">{status}</td>
              <td className="px-6 py-4">
                {new Date(createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
