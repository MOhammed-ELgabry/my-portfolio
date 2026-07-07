import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectButtons({ live, github }) {
  return (
    <div className="flex flex-wrap gap-4 mt-8">

      <a
        href={live}
        target="_blank"
        rel="noreferrer"
        className="
          inline-flex
          items-center
          gap-2
          rounded-xl
          bg-violet-600
          px-6
          py-3
          font-semibold
          text-white
          transition-all
          duration-300
          hover:bg-violet-500
          hover:scale-105
        "
      >
        <FaExternalLinkAlt />
        Live Demo
      </a>

      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        className="
          inline-flex
          items-center
          gap-2
          rounded-xl
          border
          border-cyan-400
          px-6
          py-3
          font-semibold
          text-cyan-300
          transition-all
          duration-300
          hover:bg-cyan-400
          hover:text-black
          hover:scale-105
        "
      >
        <FaGithub />
        GitHub
      </a>

    </div>
  );
}