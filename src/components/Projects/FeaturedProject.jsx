import { motion } from "framer-motion";

import ProjectButtons from "./ProjectButtons";
import TechBadge from "./TechBadge";

export default function FeaturedProject({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
      "
    >
      {/* هنا هنضيف الصورة والمحتوى في الخطوة الجاية */}

      {/* ProjectButtons hides GitHub (shows a private-repo note) / Live when null */}
      <ProjectButtons live={project.live} github={project.github} />

    </motion.article>
  );
}