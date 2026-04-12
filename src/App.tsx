import { useContext, useState } from "react";
import { AppContext } from "./context/AppContext";
import { useTaskFilters } from "./hooks/useTaskFilters";
import { useSelectedProject } from "./hooks/useSelectedProject";

function App() {
  const { state, dispatch } = useContext(AppContext);

  const [projectName, setProjectName] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [taskName, setTaskName] = useState("");

  const selectedProject = useSelectedProject(state.projects, selectedProjectId);

  const {
    searchText,
    setSearchText,
    filterStatus,
    setFilterStatus,
    filteredTasks,
  } = useTaskFilters(selectedProject ? selectedProject.tasks : []);

  function handleAddProject() {
    if (projectName.trim() === "") {
      return;
    }

    const newProject = {
      id: Date.now().toString(),
      name: projectName,
      tasks: [],
    };

    dispatch({
      type: "ADD_PROJECT",
      payload: newProject,
    });

    setProjectName("");
  }

  function handleAddTask() {
    if (taskName.trim() === "") {
      return;
    }

    if (selectedProjectId === "") {
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: taskName,
      completed: false,
    };

    dispatch({
      type: "ADD_TASK",
      payload: {
        projectId: selectedProjectId,
        task: newTask,
      },
    });

    setTaskName("");
  }

  return (
    <div>
      <h1>Team Task Hub</h1>

      <input
        type="text"
        placeholder="Enter project name"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
      />

      <button onClick={handleAddProject}>Add Project</button>

      <h2>Project List</h2>

      {state.projects.length === 0 ? (
        <p>No projects available.</p>
      ) : (
        <ul>
          {state.projects.map((project) => (
            <li key={project.id}>
              <button onClick={() => setSelectedProjectId(project.id)}>
                Select
              </button>{" "}
              {project.name}{" "}
              <button
                onClick={() =>
                  dispatch({
                    type: "DELETE_PROJECT",
                    payload: project.id,
                  })
                }
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <h2>Selected Project</h2>
      {selectedProject ? (
        <div>
          <h3>{selectedProject.name}</h3>
          <input
            type="text"
            placeholder="Enter task name"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
          <button onClick={handleAddTask}>Add Task</button>

          <h3> Search and Filter Tasks</h3>

          <input
            type="text"
            placeholder="Search tasks"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(
                e.target.value as "all" | "completed" | "not_completed",
              )
            }
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="not_completed">Not Completed</option>
          </select>

          <h3>Tasks</h3>

          {filteredTasks.length === 0 ? (
            <p>No matching tasks</p>
          ) : (
            <ul>
              {filteredTasks.map((task) => (
                <li key={task.id}>
                  {task.title} -{" "}
                  {task.completed ? "Completed" : "Not Completed"}{" "}
                  <button
                    onClick={() =>
                      dispatch({
                        type: "TOGGLE_TASK",
                        payload: {
                          projectId: selectedProjectId,
                          taskId: task.id,
                        },
                      })
                    }
                  >
                    Completed | Not Completed
                  </button>
                  <button
                    onClick={() =>
                      dispatch({
                        type: "DELETE_TASK",
                        payload: {
                          projectId: selectedProjectId,
                          taskId: task.id,
                        },
                      })
                    }
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p>No project selected.</p>
      )}
    </div>
  );
}

export default App;
