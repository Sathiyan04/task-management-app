import { useTasks } from "../../context/TaskContext";

export default function NotificationDropdown() {
  const { tasks } = useTasks();

  const today = new Date().toISOString().split("T")[0];

  const notifications = tasks.filter((task) => {
    if (task.archived) return false;

    return (
      task.status === "Pending" ||
      task.dueDate === today ||
      (task.dueDate < today &&
        task.status !== "Completed")
    );
  });

  return (
    <div className="absolute right-0 mt-3 w-80 rounded-xl bg-white shadow-xl border z-50">

      <div className="border-b p-4">
        <h2 className="font-bold text-lg">
          Notifications
        </h2>
      </div>

      {notifications.length === 0 ? (
        <p className="p-5 text-gray-500 text-center">
          No Notifications 
        </p>
      ) : (
        <div className="max-h-80 overflow-y-auto">

          {notifications.map((task) => (
            <div
              key={task.id}
              className="border-b p-4 hover:bg-gray-50"
            >
              <h3 className="font-semibold">
                {task.title}
              </h3>

              <p className="text-sm text-gray-500">
                {task.category}
              </p>

              <div className="mt-2 flex gap-2">

                {task.status === "Pending" && (
                  <span className="rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-700">
                    Pending
                  </span>
                )}

                {task.dueDate === today && (
                  <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                    Today
                  </span>
                )}

                {task.dueDate < today &&
                  task.status !== "Completed" && (
                    <span className="rounded bg-red-100 px-2 py-1 text-xs text-red-700">
                      Overdue
                    </span>
                  )}

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}