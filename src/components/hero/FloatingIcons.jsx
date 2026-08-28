import { motion } from "framer-motion";

import {
  FaReact,
  FaGithub,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiFirebase,
  SiTailwindcss,
  SiStrapi,
  SiVercel,
} from "react-icons/si";

const icons = [
  {
    Icon: FaReact,
    color: "#61DAFB",
    top: "-12%",
    left: "38%",
  },

  {
    Icon: SiJavascript,
    color: "#F7DF1E",
    top: "18%",
    right: "-16%",
  },

  {
    Icon: SiFirebase,
    color: "#FFCA28",
    bottom: "18%",
    left: "-16%",
  },

  {
    Icon: SiStrapi,
    color: "#8E75FF",
    bottom: "18%",
    right: "-16%",
  },

  {
    Icon: FaGithub,
    color: "#FFFFFF",
    top: "52%",
    right: "-18%",
  },

  {
    Icon: SiTailwindcss,
    color: "#38BDF8",
    bottom: "-12%",
    left: "38%",
  },

  {
    Icon: SiVercel,
    color: "#FFFFFF",
    top: "-12%",
    right: "38%",
  },

  {
    Icon: FaGitAlt,
    color: "#F05032",
    top: "52%",
    left: "-18%",
  },
];

export default function FloatingIcons() {
  return (
    <>
      {icons.map(({ Icon, color, ...position }, index) => (
        <motion.div
          key={index}
          className="
            absolute
            z-20
            w-16
            h-16
            flex
            items-center
            justify-center
            rounded-full
            border
            border-[var(--color-border)]
            bg-[var(--color-surface)]
            backdrop-blur-xl
            shadow-[0_0_30px_rgba(124,58,237,.25)]
            cursor-pointer
          "
          style={position}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 6, -6, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 4 + index * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{
            scale: 1.25,
            rotate: 360,
          }}
        >
          <Icon size={38} color={color} />
        </motion.div>
      ))}
    </>
  );
}