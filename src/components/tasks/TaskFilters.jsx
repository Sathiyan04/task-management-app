export default function TaskFilters({
  status,
  setStatus,
  priority,
  setPriority,
}) {
  return (
    <div className="mb-6 grid gap-4 md:grid-cols-2">

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
        className="rounded-lg border p-3"
      >
        <option value="All">
          All Status
        </option>

        <option value="Pending">
          Pending
        </option>

        <option value="Completed">
          Completed
        </option>

      </select>

      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value)
        }
        className="rounded-lg border p-3"
      >
        <option value="All">
          All Priority
        </option>

        <option value="High">
          High
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="Low">
          Low
        </option>

      </select>

    </div>
  );
}