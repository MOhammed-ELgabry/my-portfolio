import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar, FaImage, FaLock } from "react-icons/fa";

export default function ProjectCard({ project, featured = false }) {
  return (
    <motion.div
      whileHover={{
        y: -12,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-[var(--color-border)]
        bg-[var(--color-surface)]
        backdrop-blur-xl
        shadow-xl
        transition-colors
        duration-300
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden">

        {featured && (
          <span
            className="
              absolute
              top-4
              left-4
              z-10
              inline-flex
              items-center
              gap-1.5
              rounded-full
              bg-gradient-to-r
              from-cyan-500
              to-violet-600
              px-3
              py-1.5
              text-xs
              font-semibold
              uppercase
              tracking-wide
              text-white
              shadow-lg
            "
          >
            <FaStar size={11} />
            Flagship Project
          </span>
        )}

        {project.image ? (

          <img
            src={project.image}
            alt={project.title}
            className="
              aspect-[16/10]
              w-full
              object-cover
              object-top
              transition-transform
              duration-700
              group-hover:scale-110
            "
          />

        ) : (

          <div
            className="
              relative
              flex
              aspect-[16/10]
              w-full
              flex-col
              items-center
              justify-center
              gap-3
              bg-[var(--color-surface)]
              px-6
              text-center
            "
          >
            <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-[var(--color-border)]" />
            <FaImage className="relative text-4xl text-[var(--color-muted)]" />
            <p className="relative text-sm font-medium text-[var(--color-muted)]">
              {project.title} — screenshot coming soon
            </p>
          </div>

        )}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-[var(--color-bg)]
            via-transparent
            to-transparent
          "
        />

      </div>

      {/* Content */}

      <div className="p-6">

        <div className="flex flex-wrap items-center gap-3">

          <h3 className="text-2xl font-bold text-[var(--color-text)]">
            {project.title}
          </h3>

          {project.status && (
            <span
              className="
                rounded-full
                border
                border-amber-400/30
                bg-amber-500/15
                px-2.5
                py-0.5
                text-xs
                font-medium
                text-amber-400
              "
            >
              {project.status}
            </span>
          )}

        </div>

        <p className="mt-4 leading-7 text-[var(--color-text-secondary)]">
          {project.description}
        </p>

        {/* Tech */}

        <div className="mt-6 flex flex-wrap gap-2">

          {project.tech.map((tech) => (

            <span
              key={tech}
              className="
                rounded-full
                bg-cyan-500/10
                px-3
                py-1
                text-sm
                text-[var(--color-accent-cyan)]
                border
                border-cyan-500/20
              "
            >
              {tech}
            </span>

          ))}

        </div>

        {/* Buttons */}

<div className="mt-8 flex flex-wrap gap-4">

  {project.live && (

    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      className="
        flex
        items-center
        gap-2
        rounded-xl
        bg-violet-600
        px-5
        py-3
        text-white
        transition
        hover:bg-violet-500
      "
    >
      <FaExternalLinkAlt />
      Live Demo
    </a>

  )}

  {project.github ? (

    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className="
        flex
        items-center
        gap-2
        rounded-xl
        border
        border-[var(--color-accent-cyan)]
        px-5
        py-3
        text-[var(--color-accent-cyan)]
        transition
        hover:bg-cyan-400
        hover:text-black
      "
    >
      <FaGithub />
      GitHub
    </a>

  ) : (

    <span className="flex items-center gap-2 py-3 text-sm text-[var(--color-muted)]">
      <FaLock size={12} />
      Private repository — code walkthrough on request
    </span>

  )}

</div>

      </div>

    </motion.div>
  );
}
