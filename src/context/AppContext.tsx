import { createContext, useReducer } from "react";
import type { ReactNode, Dispatch } from "react";
import type { Project } from "../types/project";
import type { Task } from "../types/task";

type State = {
  projects: Project[];
};

type AddTaskPayload = {
  projectId: string;
  task: Task;
};

type Action =
  | { type: "ADD_PROJECT"; payload: Project }
  | { type: "DELETE_PROJECT"; payload: string }
  | { type: "ADD_TASK"; payload: AddTaskPayload };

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
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
