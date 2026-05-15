import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import { AppProvider } from "./context/AppContext";

function renderApp() {
  return render(
    <AppProvider>
      <App />
    </AppProvider>,
  );
}

describe("Team Task Hub", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("lets users create a project, select it and add tasks", async () => {
    const user = userEvent.setup();

    renderApp();

    expect(
      screen.getByRole("heading", { name: /team task hub/i }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/project name/i), "Project 1");
    await user.click(screen.getByRole("button", { name: /add project/i }));

    expect(screen.getByText("Project 1")).toBeInTheDocument();
    expect(screen.getByText("0 tasks")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /select/i }));

    expect(
      screen.getByRole("heading", { name: /project 1/i }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/task name/i), "Finish testing");
    await user.click(screen.getByRole("button", { name: /add task/i }));

    expect(screen.getByText("Finish testing")).toBeInTheDocument();
    expect(screen.getByText("Not Completed")).toBeInTheDocument();
  });

  it("lets the user complete and search for a task", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.type(screen.getByLabelText(/project name/i), "Project 1");
    await user.click(screen.getByRole("button", { name: /add project/i }));
    await user.click(screen.getByRole("button", { name: /select/i }));

    await user.type(screen.getByLabelText(/task name/i), "Write report");
    await user.click(screen.getByRole("button", { name: /add task/i }));

    const taskItem = screen.getByText("Write report").closest("li");
    expect(taskItem).not.toBeNull();

    await user.click(
      within(taskItem as HTMLElement).getByRole("button", {
        name: /complete/i,
      }),
    );

    expect(screen.getByText("Completed")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/search tasks/i), "report");

    expect(screen.getByText("Write report")).toBeInTheDocument();
  });
});
