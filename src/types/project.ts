import type { Task } from "./task";

export type Project = {
  id: string;
  name: string;
  description: string;
  tasks: Task[];
};
