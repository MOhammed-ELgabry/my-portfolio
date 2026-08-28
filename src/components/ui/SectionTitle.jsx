import { motion } from "framer-motion";

export default function SectionTitle({ title, subtitle, eyebrow = "My Skills" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto"
    >
      <p className="uppercase tracking-[6px] text-[var(--color-accent-cyan)] font-semibold mb-4">
        {eyebrow}
      </p>

      <h2 className="text-4xl md:text-5xl font-black text-[var(--color-text)]">
        {title}
      </h2>

      <p className="mt-6 text-[var(--color-text-secondary)] leading-8">
        {subtitle}
      </p>
    </motion.div>
  );
}