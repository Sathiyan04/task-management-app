import { motion } from "framer-motion";
import { format } from "date-fns";

import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";
import TaskActions from "./TaskActions";


export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onDuplicate,
  onComplete,
  onArchive,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      className="rounded-xl bg-white p-5 shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          {task.title}
        </h2>

        <PriorityBadge priority={task.priority} />
      </div>

      <p className="mb-4 text-gray-600">
        {task.description}
      </p>

      <div className="space-y-2 text-sm">

        <StatusBadge status={task.status} />

        <p>
          <strong>Category:</strong>{" "}
          {task.category}
        </p>

        <p>
          <strong>Due:</strong>{" "}
          {format(
            new Date(task.dueDate),
            "dd MMM yyyy"
          )}
        </p>

      </div>

      <TaskActions
        task={task}
        onEdit={onEdit}
        onDelete={onDelete}
        onDuplicate={onDuplicate}
        onComplete={onComplete}
        onArchive={onArchive}
      />

    </motion.div>

    
    
  );
}