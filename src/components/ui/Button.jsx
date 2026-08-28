import { motion } from "framer-motion";

export default function Button({
  children,
  href,
  variant = "primary",
}) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-600/30",

    secondary:
      "border border-[var(--color-accent-cyan)] text-[var(--color-accent-cyan)] hover:bg-cyan-400 hover:text-black",
  };

  const className = `${base} ${variants[variant]}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}