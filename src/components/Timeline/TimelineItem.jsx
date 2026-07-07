import { motion } from "framer-motion";

export default function TimelineItem({ item }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .6 }}
      className="relative pl-12 pb-12"
    >
      {/* Line */}

      <div className="absolute left-3 top-0 h-full w-[2px] bg-cyan-500/30" />

      {/* Dot */}

      <div className="absolute left-0 top-2 h-6 w-6 rounded-full bg-cyan-400 shadow-lg shadow-cyan-500/60" />

      <span className="text-cyan-400 font-semibold">
        {item.year}
      </span>

      <h3 className="mt-2 text-2xl font-bold text-white">
        {item.title}
      </h3>

      <h4 className="text-violet-300">
        {item.company}
      </h4>

      <p className="mt-3 leading-7 text-gray-400">
        {item.description}
      </p>
    </motion.div>
  );
}