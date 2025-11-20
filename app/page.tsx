export default function MarketingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-10 px-6 py-24 text-center">
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
          AI-native SaaS starter
        </p>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Go from idea to deployed product in a single working session.
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-600">
          Opinionated Next.js + Supabase scaffolding with Prisma, Tailwind, Zod, and AI playbooks baked in. Fork this
          repo, wire up auth, and start shipping.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href="/dashboard"
          className="rounded-md bg-slate-900 px-6 py-3 text-base font-medium text-white transition hover:bg-slate-800"
        >
          Open the demo dashboard
        </a>
        <a
          href="https://vercel.com/new"
          className="rounded-md border border-slate-200 px-6 py-3 text-base font-medium text-slate-900 transition hover:border-slate-900"
        >
          Deploy to Vercel
        </a>
      </div>

      <div className="grid gap-6 text-left sm:grid-cols-3">
        {[
          {
            title: "AI-ready structure",
            description: "docs/ai-setup.md and .cursorrules keep Cursor or Claude aligned with your house style.",
          },
          {
            title: "Production primitives",
            description: "Env validation, Prisma client, services layer, validation, and server actions wired in.",
          },
          {
            title: "Composable UI",
            description: "Tailwind + lightweight patterns so you can layer any component library on top.",
          },
        ].map((feature) => (
          <div key={feature.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

