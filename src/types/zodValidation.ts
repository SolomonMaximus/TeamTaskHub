import { z } from "zod";

export const taskValidator = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
});

export const projectValidator = z.object({
  id: z.string(),
  name: z.string(),
  tasks: z.array(taskValidator),
});

export const projectsValidator = z.array(projectValidator);
