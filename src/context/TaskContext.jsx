import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import generateId from "../utils/generateId";
import { useAuth } from "./AuthContext";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const { user } = useAuth();

  
  const storageKey = user
    ? `tasks_${user.id}`
    : "tasks_guest";

  const [tasks, setTasks] = useLocalStorage(storageKey, []);


  const createTask = (task) => {
    const now = new Date().toISOString();

    const newTask = {
      id: generateId(),
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate,
      status: task.status || "Pending",
      archived: false,
      createdAt: now,
      updatedAt: now,
    };

    setTasks([...tasks, newTask]);
  };


  const updateTask = (id, updatedTask) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            ...updatedTask,
            updatedAt: new Date().toISOString(),
          }
        : task
    );

    setTasks(updatedTasks);
  };

  
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
  };

  const duplicateTask = (id) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    const copy = {
      ...task,
      id: generateId(),
      title: `${task.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTasks([...tasks, copy]);
  };

  const completeTask = (id) => {
    updateTask(id, {
      status: "Completed",
    });
  };

  const pendingTask = (id) => {
    updateTask(id, {
      status: "Pending",
    });
  };


  const archiveTask = (id) => {
    updateTask(id, {
      archived: true,
    });
  };

  const restoreTask = (id) => {
    updateTask(id, {
      archived: false,
    });
  };


  const clearAllTasks = () => {
    setTasks([]);
  };


  const stats = useMemo(() => {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    return {
      total: tasks.filter(
        (task) => !task.archived
      ).length,

      completed: tasks.filter(
        (task) =>
          task.status === "Completed" &&
          !task.archived
      ).length,

      pending: tasks.filter(
        (task) =>
          task.status === "Pending" &&
          !task.archived
      ).length,

      high: tasks.filter(
        (task) =>
          task.priority === "High" &&
          !task.archived
      ).length,

      today: tasks.filter(
        (task) =>
          task.dueDate === today &&
          !task.archived
      ).length,

      overdue: tasks.filter(
        (task) =>
          task.dueDate < today &&
          task.status !== "Completed" &&
          !task.archived
      ).length,
    };
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,

        createTask,
        updateTask,
        deleteTask,
        duplicateTask,

        completeTask,
        pendingTask,

        archiveTask,
        restoreTask,

        clearAllTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}