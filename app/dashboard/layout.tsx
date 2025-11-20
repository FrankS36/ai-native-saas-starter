import Link from "next/link";
import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">SaaS Starter</p>
            <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
          </div>

          <nav className="flex items-center gap-4 text-sm text-slate-600">
            <Link href="/dashboard" className="font-medium text-slate-900 hover:text-slate-700">
              Home
            </Link>
            <Link href="/" className="hover:text-slate-900">
              Marketing site
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 transition hover:text-slate-900"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10">{children}</main>
    </div>
  );
}

