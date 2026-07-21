import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../components/layout/DashboardLayout";
import TaskModal from "../components/modals/TaskModal";
import ConfirmModal from "../components/modals/ConfirmModal";
import TaskForm from "../components/forms/TaskForm";
import TaskCard from "../components/tasks/TaskCard";
import SearchBar from "../components/tasks/SearchBar";
import TaskFilters from "../components/tasks/TaskFilters";

import { useTasks } from "../context/TaskContext";

export default function Tasks() {
  const [searchParams] = useSearchParams();

  const [isOpen, setIsOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [deleteTaskId, setDeleteTaskId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    duplicateTask,
    completeTask,
    archiveTask,
  } = useTasks();


  useEffect(() => {
    const statusParam = searchParams.get("status");
    const priorityParam = searchParams.get("priority");

    setStatus(statusParam || "All");
    setPriority(priorityParam || "All");
  }, [searchParams]);


  const handleCreateTask = (task) => {
    createTask(task);
    toast.success("Task Created");
    setIsOpen(false);
  };


  const handleUpdateTask = (updatedTask) => {
    updateTask(editingTask.id, updatedTask);

    toast.success("Task Updated");

    setEditingTask(null);
    setIsOpen(false);
  };

  const handleDelete = (id) => {
    setDeleteTaskId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    deleteTask(deleteTaskId);

    toast.success("Task Deleted");

    setDeleteTaskId(null);
    setShowDeleteModal(false);
  };


  const handleDuplicate = (id) => {
    duplicateTask(id);
    toast.success("Task Duplicated");
  };

  const handleComplete = (id) => {
    completeTask(id);
    toast.success("Task Completed");
  };


  const handleArchive = (id) => {
    archiveTask(id);
    toast.success("Task Archived");
  };


  const handleEdit = (task) => {
    setEditingTask(task);
    setIsOpen(true);
  };

  const activeTasks = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];

    const dueFilter = searchParams.get("due");

    return tasks.filter((task) => {
      if (task.archived) return false;

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || task.status === status;

      const matchesPriority =
        priority === "All" || task.priority === priority;

      const matchesDue =
        !dueFilter ||
        (dueFilter === "today" &&
          task.dueDate === today) ||
        (dueFilter === "overdue" &&
          task.dueDate < today &&
          task.status !== "Completed");

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesDue
      );
    });
  }, [
    tasks,
    search,
    status,
    priority,
    searchParams,
  ]);

  return (
    <DashboardLayout>
  
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Tasks
        </h1>

        <button
          onClick={() => {
            setEditingTask(null);
            setIsOpen(true);
          }}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          + New Task
        </button>
      </div>

      <div className="mb-4">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />
      </div>

      <TaskFilters
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
      />

      {activeTasks.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 text-center shadow">
          <h2 className="text-2xl font-semibold">
            No Tasks Found
          </h2>

          <p className="mt-3 text-gray-500">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {activeTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDuplicate={handleDuplicate}
              onComplete={handleComplete}
              onArchive={handleArchive}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={isOpen}
        title={editingTask ? "Edit Task" : "Create Task"}
        onClose={() => {
          setEditingTask(null);
          setIsOpen(false);
        }}
      >
        <TaskForm
          initialData={editingTask}
          buttonText={
            editingTask
              ? "Update Task"
              : "Create Task"
          }
          onSubmit={
            editingTask
              ? handleUpdateTask
              : handleCreateTask
          }
        />
      </TaskModal>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleteTaskId(null);
          setShowDeleteModal(false);
        }}
      />
    </DashboardLayout>
  );
}