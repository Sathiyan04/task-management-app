import {
  FaEdit,
  FaTrash,
  FaCopy,
  FaCheck,
  FaArchive,
} from "react-icons/fa";

export default function TaskActions({
  task,
  onEdit,
  onDelete,
  onDuplicate,
  onComplete,
  onArchive,
}) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">

      <button
        onClick={() => onEdit(task)}
        className="rounded bg-blue-500 p-2 text-white hover:bg-blue-600"
        title="Edit"
      >
        <FaEdit />
      </button>

      <button
        onClick={() => onDelete(task.id)}
        className="rounded bg-red-500 p-2 text-white hover:bg-red-600"
        title="Delete"
      >
        <FaTrash />
      </button>

      <button
        onClick={() => onDuplicate(task.id)}
        className="rounded bg-purple-500 p-2 text-white hover:bg-purple-600"
        title="Duplicate"
      >
        <FaCopy />
      </button>

      {task.status !== "Completed" && (
        <button
          onClick={() => onComplete(task.id)}
          className="rounded bg-green-500 p-2 text-white hover:bg-green-600"
          title="Complete"
        >
          <FaCheck />
        </button>
      )}

      <button
        onClick={() => onArchive(task.id)}
        className="rounded bg-gray-700 p-2 text-white hover:bg-gray-800"
        title="Archive"
      >
        <FaArchive />
      </button>

    </div>
  );
}