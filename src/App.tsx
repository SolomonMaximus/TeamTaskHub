import { useContext } from "react";
import { AppContext } from "./context/AppContext";

function App() {
  const { state, dispatch } = useContext(AppContext);

  function handleAddProject() {
    const newProject = {
      id: Date.now().toString(),
      name: "Project 1",
      tasks: [],
    };

    dispatch({
      type: "ADD_PROJECT",
      payload: newProject,
    });
  }

  return (
    <div>
      <h1>Projects</h1>

      <button onClick={handleAddProject}>Add Project</button>

      <h2>Project List</h2>

      {state.projects.length === 0 ? (
        <p>No projects available.</p>
      ) : (
        <ul>
          {state.projects.map((project) => (
            <li key={project.id}>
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
    </div>
  );
}

export default App;
