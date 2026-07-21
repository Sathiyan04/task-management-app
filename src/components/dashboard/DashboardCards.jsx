import { useNavigate } from "react-router-dom";
import { useTasks } from "../../context/TaskContext";
import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaCalendarDay,
  FaCalendarTimes,
} from "react-icons/fa";

export default function DashboardCards() {
  const navigate = useNavigate();
  const { stats } = useTasks();

  const cards = [
    {
      title: "Total Tasks",
      value: stats.total,
      icon: <FaTasks size={28} />,
      color: "from-blue-500 to-blue-700",
      url: "/tasks",
    },
    {
      title: "Completed",
      value: stats.completed,
      icon: <FaCheckCircle size={28} />,
      color: "from-green-500 to-green-700",
      url: "/tasks?status=Completed",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: <FaClock size={28} />,
      color: "from-yellow-500 to-orange-500",
      url: "/tasks?status=Pending",
    },
    {
      title: "High Priority",
      value: stats.high,
      icon: <FaExclamationTriangle size={28} />,
      color: "from-red-500 to-red-700",
      url: "/tasks?priority=High",
    },
    {
      title: "Today's Tasks",
      value: stats.today,
      icon: <FaCalendarDay size={28} />,
      color: "from-cyan-500 to-blue-500",
      url: "/tasks?due=today",
    },
    {
      title: "Overdue",
      value: stats.overdue,
      icon: <FaCalendarTimes size={28} />,
      color: "from-pink-500 to-red-500",
      url: "/tasks?due=overdue",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          onClick={() => navigate(card.url)}
          className={`cursor-pointer rounded-xl bg-gradient-to-r ${card.color} p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg">{card.title}</p>

              <h2 className="mt-2 text-4xl font-bold">
                {card.value}
              </h2>
            </div>

            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}