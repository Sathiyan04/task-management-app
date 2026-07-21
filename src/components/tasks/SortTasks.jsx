export default function SortTasks({
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row">

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="rounded-lg border p-3"
      >
        <option value="createdAt">
          Sort by Created Date
        </option>

        <option value="title">
          Sort by Title
        </option>

        <option value="dueDate">
          Sort by Due Date
        </option>

        <option value="priority">
          Sort by Priority
        </option>

        <option value="updatedAt">
          Sort by Updated Date
        </option>
      </select>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="rounded-lg border p-3"
      >
        <option value="asc">
          Ascending
        </option>

        <option value="desc">
          Descending
        </option>
      </select>

    </div>
  );
}