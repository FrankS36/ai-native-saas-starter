"use server";

import { revalidatePath } from "next/cache";
import { projectSchema } from "@/lib/validation/project";
import { createProject } from "@/lib/services/projectService";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/types/actions";

const successState: ActionState = {
  status: "success",
  message: "Project created.",
};

export async function createProjectAction(_: ActionState, formData: FormData): Promise<ActionState> {
  const validationResult = projectSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });

  if (!validationResult.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: validationResult.error.flatten().fieldErrors,
    };
  }

  try {
    const user = await requireUser();
    await createProject(user.id, validationResult.data);
    revalidatePath("/dashboard");
    return successState;
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Failed to create project. Try again.",
    };
  }
}

