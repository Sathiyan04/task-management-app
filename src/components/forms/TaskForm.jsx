import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function TaskForm({
  onSubmit,
  initialData = null,
  buttonText = "Save Task",
}) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    category: "Work",
    dueDate: "",
    status: "Pending",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title,
        description: initialData.description,
        priority: initialData.priority,
        category: initialData.category,
        dueDate: initialData.dueDate,
        status: initialData.status,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!form.description.trim()) {
      toast.error("Description is required");
      return;
    }

    if (!form.dueDate) {
      toast.error("Due date is required");
      return;
    }

    onSubmit(form);

    if (!initialData) {
      setForm({
        title: "",
        description: "",
        priority: "Medium",
        category: "Work",
        dueDate: "",
        status: "Pending",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Task Title"
        className="w-full rounded border p-3"
      />

      <textarea
        name="description"
        rows="4"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        className="w-full rounded border p-3"
      />

      <div className="grid gap-4 md:grid-cols-2">

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="rounded border p-3"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="rounded border p-3"
        >
          <option>Work</option>
          <option>Personal</option>
          <option>Study</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>

      </div>

      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="w-full rounded border p-3"
      >
        <option>Pending</option>
        <option>Completed</option>
      </select>

      <button
        className="w-full rounded bg-blue-600 py-3 text-white hover:bg-blue-700"
      >
        {buttonText}
      </button>

    </form>
  );
}