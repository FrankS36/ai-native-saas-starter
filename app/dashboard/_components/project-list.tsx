import type { Project } from "@/types/domain";

export function ProjectList({ projects, dbConnected }: { projects: Project[]; dbConnected: boolean }) {
  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center">
        <p className="text-base font-medium text-slate-900">
          {dbConnected ? "No projects yet" : "Demo mode"}
        </p>
        <p className="text-sm text-slate-500">
          {dbConnected
            ? "Create your first project to see the list populate."
            : "This component demonstrates the empty state pattern. Connect a database to persist data."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
          <tr>
            <th scope="col" className="px-6 py-3">
              Name
            </th>
            <th scope="col" className="px-6 py-3">
              Description
            </th>
            <th scope="col" className="px-6 py-3">
              Created
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
          {projects.map((project) => (
            <tr key={project.id} className="hover:bg-slate-50/70">
              <td className="px-6 py-4 font-medium text-slate-900">{project.name}</td>
              <td className="px-6 py-4">{project.description ?? "—"}</td>
              <td className="px-6 py-4 text-slate-500">
                {new Intl.DateTimeFormat("en", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }).format(project.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

