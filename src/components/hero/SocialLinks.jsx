import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";

const socials = [
  {
    icon: FaGithub,
    href: "https://github.com/MOhammed-ELgabry",
    color: "#ffffff",
  },
  {
    icon: FaLinkedinIn,
    href: "https://linkedin.com/in/mohammed-elgabry-94b052326/",
    color: "#0A66C2",
  },
  {
    icon: FaFacebookF,
    href: "https://facebook.com/mohamed.elgabry.5454",
    color: "#1877F2",
  },
];

export default function SocialLinks() {
  return (
    <div className=" flex items-center gap-5 pt-8">

      {socials.map(({ icon: Icon, href, color }, index) => (

        <motion.a
          key={index}
          href={href}
          target="_blank"
          rel="noreferrer"
          whileHover={{
            y: -6,
            scale: 1.15,
            rotate: 8,
          }}
          whileTap={{
            scale: .9,
          }}
          className="
            group
            relative
            flex
            h-16 
            w-16
            items-center
            justify-center
            rounded-full
            border
            border-[var(--color-border)]
            bg-[var(--color-surface)]
            backdrop-blur-xl
            transition-all
          "
        >

          <div
            className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition"
            style={{
              background: color,
            }}
          />

          <Icon
            size={22}
            color={color}
            className="relative z-10"
          />

        </motion.a>

      ))}

    </div>
  );
}