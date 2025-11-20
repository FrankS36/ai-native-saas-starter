import { describe, expect, it, vi, beforeEach } from "vitest";

vi.mock("@/lib/db", () => ({
  prisma: {
    project: {
      findMany: vi.fn(),
      create: vi.fn(),
    },
  },
}));

const { prisma } = await import("@/lib/db");
const { listProjectsForUser, createProject } = await import("../projectService");
const prismaMock = prisma as unknown as {
  project: {
    findMany: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };
};

describe("projectService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("lists projects for a user ordered by created date", async () => {
    const userId = "user-1";
    const expected = [{ id: "proj-1" }];
    prismaMock.project.findMany.mockResolvedValue(expected);

    const result = await listProjectsForUser(userId);

    expect(prismaMock.project.findMany).toHaveBeenCalledWith({
      where: { ownerId: userId },
      orderBy: { createdAt: "desc" },
    });
    expect(result).toBe(expected);
  });

  it("creates a project", async () => {
    const userId = "user-1";
    const payload = { name: "Test", description: "Desc" };
    const created = { id: "proj-1" };
    prismaMock.project.create.mockResolvedValue(created);

    const result = await createProject(userId, payload);

    expect(prismaMock.project.create).toHaveBeenCalledWith({
      data: {
        ownerId: userId,
        name: payload.name,
        description: payload.description,
      },
    });
    expect(result).toBe(created);
  });
});

