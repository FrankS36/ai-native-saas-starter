export type SessionUser = {
  id: string;
  email: string;
  name?: string | null;
};

/**
 * Replace this stub with your real auth integration (Supabase Auth, NextAuth, Clerk, etc).
 * During local development we return a predictable demo user so the dashboard works out-of-the-box.
 */
export async function getUser(): Promise<SessionUser | null> {
  if (process.env.NODE_ENV === "development") {
    return {
      id: "demo-user",
      email: "demo@example.com",
      name: "Demo User",
    };
  }

  return null;
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getUser();

  if (!user) {
    throw new Error("Not authenticated. Swap src/lib/auth.ts with your auth provider before production use.");
  }

  return user;
}

