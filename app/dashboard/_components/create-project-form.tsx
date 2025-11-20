"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { ActionState } from "@/types/actions";
import type { createProjectAction } from "../actions";

const initialState: ActionState = { status: "idle" };

type CreateProjectAction = typeof createProjectAction;

export function CreateProjectForm({ action, dbConnected }: { action: CreateProjectAction; dbConnected: boolean }) {
  const [state, formAction] = useFormState(action, initialState);

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header>
        <h3 className="text-lg font-semibold text-slate-900">Create project</h3>
        <p className="text-sm text-slate-600">
          {dbConnected
            ? "Reference implementation for server actions + forms with validation."
            : "Demo: Shows server action pattern, Zod validation, and form state handling. Connect a database to persist data."}
        </p>
      </header>

      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-700">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder="ACME CRM"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
        {state.status === "error" && state.fieldErrors?.name && (
          <p className="text-sm text-red-600">{state.fieldErrors.name[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          placeholder="One or two sentences describing the project."
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
        />
        {state.status === "error" && state.fieldErrors?.description && (
          <p className="text-sm text-red-600">{state.fieldErrors.description[0]}</p>
        )}
      </div>

      <FormStatusMessage state={state} />
      <SubmitButton />
    </form>
  );
}

function FormStatusMessage({ state }: { state: ActionState }) {
  if (state.status === "idle") return null;

  const color =
    state.status === "success"
      ? "text-emerald-700 bg-emerald-50 border-emerald-100"
      : "text-red-700 bg-red-50 border-red-100";

  return (
    <p className={`rounded-md border px-3 py-2 text-sm ${color}`}>
      {state.message}
    </p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
    >
      {pending ? "Creating…" : "Create project"}
    </button>
  );
}

