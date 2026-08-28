import { motion } from "framer-motion";

export default function GlassCard({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`
        rounded-3xl
        border
        border-[var(--color-border)]
        bg-[var(--color-surface)]
        backdrop-blur-xl
        shadow-[0_0_40px_rgba(124,58,237,.25)]
        overflow-hidden
        transition-colors
        duration-300
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}