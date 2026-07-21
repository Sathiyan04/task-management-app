import { motion, AnimatePresence } from "framer-motion";

export default function TaskModal({
  isOpen,
  title,
  children,
  onClose,
}) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          exit={{
            scale: 0.8,
            opacity: 0,
          }}
          className="w-full max-w-xl rounded-xl bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b p-5">
            <h2 className="text-2xl font-bold">
              {title}
            </h2>

            <button
              onClick={onClose}
              className="text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="p-6">
            {children}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}