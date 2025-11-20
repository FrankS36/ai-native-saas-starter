import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(1, "Name is required").max(120, "Keep it short and descriptive."),
  description: z.string().max(500, "500 characters max.").optional(),
});

export type ProjectInput = z.infer<typeof projectSchema>;

