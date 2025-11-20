import { prisma } from "@/lib/db";
import type { Project } from "@/types/domain";
import type { ProjectInput } from "@/lib/validation/project";

/**
 * Checks if the database is available by attempting a simple query.
 * Returns false if the database isn't connected (e.g., no DATABASE_URL or tables don't exist).
 */
async function isDatabaseAvailable(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

export async function listProjectsForUser(userId: string): Promise<Project[]> {
  const dbAvailable = await isDatabaseAvailable();
  
  if (!dbAvailable) {
    // Return empty array in demo mode - the UI will show a helpful setup message
    return [];
  }

  try {
    return prisma.project.findMany({
      where: { ownerId: userId },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    // If query fails (e.g., table doesn't exist), return empty array
    console.warn("Failed to fetch projects:", error);
    return [];
  }
}

export async function createProject(userId: string, input: ProjectInput): Promise<Project> {
  const dbAvailable = await isDatabaseAvailable();
  
  if (!dbAvailable) {
    throw new Error(
      "Database not connected. Set up DATABASE_URL in .env.local and run `npx prisma migrate dev` to create tables."
    );
  }

  return prisma.project.create({
    data: {
      ownerId: userId,
      name: input.name,
      description: input.description,
    },
  });
}

