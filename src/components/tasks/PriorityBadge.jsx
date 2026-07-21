export default function PriorityBadge({ priority }) {
  const colors = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${colors[priority]}`}
    >
      {priority}
    </span>
  );
}