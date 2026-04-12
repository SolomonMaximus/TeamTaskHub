import { useMemo, useState } from "react";
import type { Task } from "../types/task";

type Filter = "all" | "completed" | "not_completed";

export function useTaskFilters(tasks: Task[]) {
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState<Filter>("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearchText = task.title
        .toLowerCase()
        .includes(searchText.toLowerCase());

      const matchesFilterStatus =
        filterStatus === "all" ||
        (filterStatus === "completed" && task.completed) ||
        (filterStatus === "not_completed" && !task.completed);

      return matchesSearchText && matchesFilterStatus;
    });
  }, [tasks, searchText, filterStatus]);

  return {
    searchText,
    setSearchText,
    filterStatus,
    setFilterStatus,
    filteredTasks,
  };
}
