import { useState } from "react";
import { FaBars, FaBell } from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";
import { useTasks } from "../../context/TaskContext";

import NotificationDropdown from "./NotificationDropdown";

export default function Navbar({
  setSidebarOpen,
}) {
  const { user } = useAuth();
  const { tasks } = useTasks();

  const [showNotifications, setShowNotifications] =
    useState(false);

  const today = new Date().toISOString().split("T")[0];

  const notificationCount = tasks.filter((task) => {
    if (task.archived) return false;

    return (
      task.status === "Pending" ||
      task.dueDate === today ||
      (task.dueDate < today &&
        task.status !== "Completed")
    );
  }).length;

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow">

  <div className="flex items-center gap-4">

    <button
      className="text-2xl md:hidden"
      onClick={() => setSidebarOpen(true)}
    >
      <FaBars />
    </button>

    <h1 className="text-2xl font-bold text-gray-800">
    Task Manager
  </h1>

  <p className="text-sm text-gray-500">
    Manage your daily tasks
  </p>
  
  </div>

  <div className="flex items-center gap-5">


    <div className="relative">

      <button
        onClick={() =>
          setShowNotifications(!showNotifications)
        }
      >
        <FaBell size={20} />
      </button>

      {notificationCount > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
          {notificationCount}
        </span>
      )}

      {showNotifications && (
        <NotificationDropdown />
      )}

    </div>

    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
      {user?.name?.charAt(0)}
    </div>

  </div>

</header>
  );
}