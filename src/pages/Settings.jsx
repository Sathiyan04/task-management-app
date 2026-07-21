import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaUserCircle,
  FaTrash,
  FaSignOutAlt,
  FaTasks,
} from "react-icons/fa";

import DashboardLayout from "../components/layout/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";

export default function Settings() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const { tasks, clearAllTasks } = useTasks();

  const handleClearTasks = () => {
    const confirm = window.confirm(
      "Delete all tasks?"
    );

    if (!confirm) return;

    clearAllTasks();

    toast.success("All Tasks Deleted");
  };

  const handleLogout = () => {
    logout();

    toast.success("Logged Out");

    navigate("/login");
  };

  return (
    <DashboardLayout>

      <h1 className="mb-8 text-4xl font-bold">
        Settings
      </h1>

      <div className="grid gap-6 lg:grid-cols-2">



        <div className="rounded-xl bg-white p-6 shadow">

          <div className="mb-5 flex items-center gap-4">

            <FaUserCircle
              className="text-blue-600"
              size={60}
            />

            <div>

              <h2 className="text-2xl font-bold">
                {user?.name}
              </h2>

              <p className="text-gray-500">
                {user?.email}
              </p>

            </div>

          </div>

        </div>

      

        <div className="rounded-xl bg-white p-6 shadow">

          <div className="flex items-center gap-3">

            <FaTasks
              className="text-green-600"
              size={25}
            />

            <h2 className="text-2xl font-bold">
              Application
            </h2>

          </div>

          <div className="mt-6 space-y-3">

            <p>
              <strong>Total Tasks :</strong> {tasks.length}
            </p>

            <p>
              <strong>Version :</strong> 1.0.0
            </p>

            <p>
              <strong>Storage :</strong> Local Storage
            </p>

            <p>
              <strong>Framework :</strong> React 19
            </p>

          </div>

        </div>

      </div>


      <div className="mt-8 rounded-xl bg-white p-6 shadow">

        <h2 className="mb-6 text-2xl font-bold text-red-600">
          Danger Zone
        </h2>

        <div className="flex flex-wrap gap-4">

          <button
            onClick={handleClearTasks}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-white hover:bg-red-700"
          >
            <FaTrash />
            Clear All Tasks
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-gray-800 px-6 py-3 text-white hover:bg-black"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
}