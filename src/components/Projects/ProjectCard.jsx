import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({ project }) {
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
        border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-xl
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden">

        <img
          src={project.image}
          alt={project.title}
          className="
            h-64
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-[#050816]
            via-transparent
            to-transparent
          "
        />

      </div>

      {/* Content */}

      <div className="p-6">

        <h3 className="text-2xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-gray-400">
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
                text-cyan-300
                border
                border-cyan-500/20
              "
            >
              {tech}
            </span>

          ))}

        </div>

        {/* Buttons */}

        {/* Buttons */}

<div className="mt-8 flex flex-wrap gap-4">

  {project.live !== "#" ? (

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

  ) : (

    <span
      className="
        flex
        items-center
        rounded-xl
        bg-amber-500/20
        border
        border-amber-400/30
        px-5
        py-3
        font-medium
        text-amber-300
      "
    >
      🚧 Coming Soon
    </span>

  )}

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
      border-cyan-400
      px-5
      py-3
      text-cyan-300
      transition
      hover:bg-cyan-400
      hover:text-black
    "
  >
    <FaGithub />
    GitHub
  </a>

</div>

      </div>

    </motion.div>
  );
}