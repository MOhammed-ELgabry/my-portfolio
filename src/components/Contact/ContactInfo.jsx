import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const links = [
  {
    href: "mailto:mohammedelgabry187@gmail.com",
    icon: FaEnvelope,
    label: "mohammedelgabry187@gmail.com",
    external: false,
  },
  {
    href: "https://github.com/MOhammed-ELgabry",
    icon: FaGithub,
    label: "GitHub",
    external: true,
  },
  {
    href: "https://linkedin.com/in/mohammed-elgabry-94b052326",
    icon: FaLinkedin,
    label: "LinkedIn",
    external: true,
  },
];

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="
        rounded-2xl
        md:rounded-3xl
        border
        border-[var(--color-border)]
        bg-[var(--color-surface)]
        backdrop-blur-xl
        p-6
        md:p-10
        flex
        flex-col
        justify-center
      "
    >
      <h3 className="text-3xl md:text-4xl font-bold text-[var(--color-text)]">
        Get In Touch
      </h3>

      <p className="mt-4 md:mt-6 text-base md:text-lg leading-7 md:leading-8 text-[var(--color-text-secondary)]">
        Whether you have a project, freelance opportunity,
        or a frontend position, feel free to contact me.
      </p>

      <div className="mt-8 md:mt-10 space-y-5 md:space-y-6">
        {links.map(({ href, icon: Icon, label, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="
              flex
              items-center
              gap-4
              text-[var(--color-text-secondary)]
              hover:text-[var(--color-accent-cyan)]
              transition
              break-all
            "
          >
            <Icon className="text-[var(--color-accent-cyan)] text-2xl flex-shrink-0" />

            <span className="text-sm md:text-base">
              {label}
            </span>
          </a>
        ))}
      </div>
    </motion.div>
  );
}