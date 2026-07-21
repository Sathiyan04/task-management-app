import { motion } from "framer-motion";

export default function SummaryCard({
  title,
  value,
  icon,
  gradient,
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.04,
      }}
      className={`rounded-2xl p-6 text-white shadow-xl ${gradient}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <div className="text-4xl">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}