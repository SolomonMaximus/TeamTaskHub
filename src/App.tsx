import { useContext, useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { AppContext } from "./context/AppContext";
import { useTaskFilters } from "./hooks/useTaskFilters";
import { useSelectedProject } from "./hooks/useSelectedProject";

function App() {
  const { state, dispatch } = useContext(AppContext);

  const [projectName, setProjectName] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [taskName, setTaskName] = useState("");

  const [updatedTaskId, setUpdatedTaskId] = useState("");
  const [updatedTaskTitle, setUpdatedTaskTitle] = useState("");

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

  function handleSaveTask(taskId: string) {
    if (!selectedProject) {
      return;
    }

    if (updatedTaskTitle.trim() === "") {
      return;
    }

    dispatch({
      type: "UPDATE_TASK",
      payload: {
        projectId: selectedProject.id,
        taskId,
        title: updatedTaskTitle,
      },
    });

    setUpdatedTaskId("");
    setUpdatedTaskTitle("");
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Team Task Hub
        </Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Control your projects and tasks. Add, delete, and toggle tasks to keep
          your projects organized.
        </Typography>

        <Typography variant="h5" gutterBottom>
          Add Project
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <TextField
            fullWidth
            label="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <Button variant="contained" onClick={handleAddProject}>
            Add Project
          </Button>
        </Stack>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Project List
        </Typography>

        {state.projects.length === 0 ? (
          <Typography>No projects yet</Typography>
        ) : (
          <List>
            {state.projects.map((project) => (
              <ListItem
                key={project.id}
                disableGutters
                secondaryAction={
                  <Stack direction="row" spacing={1}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => setSelectedProjectId(project.id)}
                    >
                      Select
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() =>
                        dispatch({
                          type: "DELETE_PROJECT",
                          payload: project.id,
                        })
                      }
                    >
                      Delete
                    </Button>
                  </Stack>
                }
              >
                <ListItemText
                  primary={project.name}
                  secondary={`${project.tasks.length} tasks`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Selected Project
        </Typography>

        {selectedProject ? (
          <Box>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {selectedProject.name}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mb: 3 }}
            >
              <TextField
                fullWidth
                label="Task Name"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
              <Button variant="contained" onClick={handleAddTask}>
                Add Task
              </Button>
            </Stack>

            <Typography variant="h6" gutterBottom>
              Searh and Filter Tasks
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mb: 3 }}
            >
              <TextField
                fullWidth
                label="Search Tasks"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              <FormControl fullWidth>
                <InputLabel>Filter</InputLabel>
                <Select
                  value={filterStatus}
                  label="Filter"
                  onChange={(e) =>
                    setFilterStatus(
                      e.target.value as "all" | "completed" | "not_completed",
                    )
                  }
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="not_completed">Not Completed</MenuItem>
                </Select>
              </FormControl>
            </Stack>

            <Typography variant="h6" gutterBottom>
              Tasks
            </Typography>

            {filteredTasks.length === 0 ? (
              <Typography>No tasks found</Typography>
            ) : (
              <List>
                {filteredTasks.map((task) => (
                  <ListItem
                    key={task.id}
                    disableGutters
                    secondaryAction={
                      <Stack direction="row" spacing={1}>
                        {updatedTaskId === task.id ? (
                          <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleSaveTask(task.id)}
                          >
                            Save
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {
                              setUpdatedTaskId(task.id);
                              setUpdatedTaskTitle(task.title);
                            }}
                          >
                            Edit
                          </Button>
                        )}
                        <Button
                          variant="contained"
                          color={task.completed ? "warning" : "success"}
                          onClick={() =>
                            dispatch({
                              type: "TOGGLE_TASK",
                              payload: {
                                projectId: selectedProject.id,
                                taskId: task.id,
                              },
                            })
                          }
                        >
                          {task.completed ? "Incomplete" : "Completed"}
                        </Button>
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() =>
                            dispatch({
                              type: "DELETE_TASK",
                              payload: {
                                projectId: selectedProject.id,
                                taskId: task.id,
                              },
                            })
                          }
                        >
                          Delete
                        </Button>
                      </Stack>
                    }
                  >
                    <ListItemText
                      primary={
                        updatedTaskId === task.id ? (
                          <TextField
                            size="small"
                            value={updatedTaskTitle}
                            onChange={(e) =>
                              setUpdatedTaskTitle(e.target.value)
                            }
                          />
                        ) : (
                          task.title
                        )
                      }
                      secondary={task.completed ? "Completed" : "Not Completed"}
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Box>
        ) : (
          <Typography>No project selected</Typography>
        )}
      </Paper>
    </Container>
  );
}

export default App;
