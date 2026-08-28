import { motion } from "framer-motion";

export default function ConceptPills({ concepts, label = "Security & Architecture" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mt-16"
    >
      <p className="text-center text-xs font-semibold uppercase tracking-[4px] text-[var(--color-muted)] mb-5">
        {label}
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        {concepts.map((concept) => (
          <span
            key={concept}
            className="
              rounded-full
              border
              border-[var(--color-border)]
              bg-[var(--color-surface)]
              backdrop-blur-xl
              px-4
              py-2
              text-sm
              text-[var(--color-accent-cyan)]
            "
          >
            {concept}
          </span>
        ))}
      </div>
    </motion.div>
  );
}