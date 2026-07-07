export default function TechBadge({ tech }) {
  return (
    <span
      className="
        rounded-full
        border
        border-cyan-500/20
        bg-cyan-500/10
        px-3
        py-1
        text-sm
        font-medium
        text-cyan-300
      "
    >
      {tech}
    </span>
  );
}