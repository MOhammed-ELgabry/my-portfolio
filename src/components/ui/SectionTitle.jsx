import { motion } from "framer-motion";

export default function SectionTitle({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto"
    >
      <p className="uppercase tracking-[6px] text-cyan-400 font-semibold mb-4">
        My Skills
      </p>

      <h2 className="text-4xl md:text-5xl font-black text-white">
        {title}
      </h2>

      <p className="mt-6 text-gray-400 leading-8">
        {subtitle}
      </p>
    </motion.div>
  );
}