import { requireUser } from "@/lib/auth";
import { listProjectsForUser } from "@/lib/services/projectService";
import { CreateProjectForm } from "./_components/create-project-form";
import { ProjectList } from "./_components/project-list";
import { createProjectAction } from "./actions";
import { prisma } from "@/lib/db";

async function isDatabaseConnected(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

export default async function DashboardPage() {
  const user = await requireUser();
  const projects = await listProjectsForUser(user.id);
  const dbConnected = await isDatabaseConnected();

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">Welcome</p>
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Build faster with an AI-native base</h2>
          <p className="mt-2 max-w-3xl text-base text-slate-600">
            This dashboard demonstrates server components, server actions, Prisma services, and Tailwind UI patterns.
            The form and list work without a database—they showcase the architecture you'll use when you connect your DB.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
          <p>
            Signed in as <span className="font-medium text-slate-900">{user.email}</span> (demo user). Replace `src/lib/auth.ts` to
            connect Supabase Auth, NextAuth, Clerk, etc.
          </p>
        </div>
      </section>

      {!dbConnected && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
          <p className="font-semibold text-amber-900">Database not connected (demo mode)</p>
          <p className="mt-1 text-amber-800">
            To enable data persistence: set <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">DATABASE_URL</code> in <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">.env.local</code> and run <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">npx prisma migrate dev</code>.
          </p>
        </div>
      )}

      <section className="grid gap-8 lg:grid-cols-2">
        <CreateProjectForm action={createProjectAction} dbConnected={dbConnected} />
        <div className="space-y-4">
          <header>
            <h3 className="text-lg font-semibold text-slate-900">Projects</h3>
            <p className="text-sm text-slate-600">
              {dbConnected
                ? "Data from your database via Prisma service functions."
                : "Shows empty state. Connect a database to persist projects."}
            </p>
          </header>
          <ProjectList projects={projects} dbConnected={dbConnected} />
        </div>
      </section>
    </div>
  );
}

