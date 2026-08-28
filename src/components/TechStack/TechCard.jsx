import { motion } from "framer-motion";

export default function TechCard({ tech }) {
  const Icon = tech.icon;

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.04,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-[var(--color-border)]
        bg-[var(--color-surface)]
        backdrop-blur-xl
        p-8
        flex
        flex-col
        items-center
        justify-center
        gap-5
        cursor-pointer
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-300
          blur-3xl
        "
        style={{
          background: `${tech.color}25`,
        }}
      />

      {/* Icon */}

      <Icon
        size={60}
        style={{
          color: tech.color,
        }}
        className="
          relative
          transition-transform
          duration-300
          group-hover:scale-110
          group-hover:rotate-6
        "
      />

      {/* Name */}

      <h3 className="relative text-lg font-semibold text-[var(--color-text)]">
        {tech.name}
      </h3>
    </motion.div>
  );
}