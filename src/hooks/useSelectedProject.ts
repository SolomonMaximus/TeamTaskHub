import { useMemo } from "react";
import type { Project } from "../types/project";

export function useSelectedProject(
  projects: Project[],
  selectedProjectId: string,
) {
    const selectedProject = useMemo(() => {
        return projects.find((project) => project.id === selectedProjectId);
    }, [projects, selectedProjectId]);

    return selectedProject;

}
