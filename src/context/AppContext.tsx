import { createContext } from "react";
import type { ReactNode, Dispatch } from "react";
import type { Project } from "../types/project";
import type { Task } from "../types/task";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useReducer, useEffect } from "react";
import { projectsValidator } from "../types/zodValidation";

type State = {
  projects: Project[];
};

type AddTaskPayload = {
  projectId: string;
  task: Task;
};

type DeleteTaskPayload = {
  projectId: string;
  taskId: string;
};

type ToggleTaskPayload = {
  projectId: string;
  taskId: string;
};

type UpdateTaskPayload = {
  projectId: string;
  taskId: string;
  title: string;
};

type Action =
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "DELETE_PROJECT"; payload: string }
  | { type: "ADD_TASK"; payload: AddTaskPayload }
  | { type: "DELETE_TASK"; payload: DeleteTaskPayload }
  | { type: "TOGGLE_TASK"; payload: ToggleTaskPayload }
  | { type: "UPDATE_TASK"; payload: UpdateTaskPayload };

const initialState: State = {
  projects: [],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_PROJECT":
      return { ...state, projects: [...state.projects, action.payload] };

    case "DELETE_PROJECT":
      return {
        ...state,
        projects: state.projects.filter(
          (project) => project.id !== action.payload,
        ),
      };

    case "ADD_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: [...project.tasks, action.payload.task],
              }
            : project,
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.filter(
                  (task) => task.id !== action.payload.taskId,
                ),
              }
            : project,
        ),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? { ...task, completed: !task.completed }
                    : task,
                ),
              }
            : project,
        ),
      };

    case "UPDATE_TASK":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.map((task) =>
                  task.id === action.payload.taskId
                    ? { ...task, title: action.payload.title }
                    : task,
                ),
              }
            : project,
        ),
      };

    default:
      return state;
  }
}

type AppContextType = {
  state: State;
  dispatch: Dispatch<Action>;
};

export const AppContext = createContext<AppContextType>({
  state: initialState,
  dispatch: () => undefined,
});

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [savedProjects, setSavedProjects] = useLocalStorage<Project[]>(
    "projects",
    [],
    projectsValidator,
  );
  const [state, dispatch] = useReducer(reducer, {
    projects: savedProjects,
  });

  useEffect(() => {
    setSavedProjects(state.projects);
  }, [state.projects, setSavedProjects]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
