// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// const links = [
//   { name: "Home", href: "#hero" },
//   { name: "Projects", href: "#projects" },
//   { name: "Tech", href: "#tech" },
//   { name: "Timeline", href: "#timeline" },
//   { name: "Contact", href: "#contact" },
// ];

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 40);
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <motion.header
//       initial={{ y: -80 }}
//       animate={{ y: 0 }}
//       transition={{ duration: .7 }}
//       className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
//         scrolled
//           ? "backdrop-blur-xl bg-white/5 border-b border-white/10 shadow-xl"
//           : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

//         <motion.h1
//           whileHover={{ scale: 1.05 }}
//           className="font-black text-2xl tracking-wider cursor-pointer"
//         >
//           <span className="text-cyan-400">&lt;</span>
//           Mohammed
//           <span className="text-violet-400">.</span>
//           <span className="text-cyan-400">/&gt;</span>
//         </motion.h1>

//         <nav className="hidden md:flex gap-10">

//           {links.map((link) => (
//             <motion.a
//               key={link.name}
//               href={link.href}
//               whileHover={{ y: -2 }}
//               className="relative text-gray-300 hover:text-white transition"
//             >
//               {link.name}

//               <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-cyan-400 transition-all duration-300 hover:w-full" />
//             </motion.a>
//           ))}

//         </nav>

//       </div>
//     </motion.header>
//   );
// }

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import useActiveSection from "../../hooks/useActiveSection";
import ThemeColorPicker from "../ui/ThemeColorPicker";
const links = [
  { name: "Home", href: "#hero" },
  { name: "Tech", href: "#tech" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
const active = useActiveSection();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[var(--color-surface-strong)] border-b border-[var(--color-border)] shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Logo */}

        <motion.a
          href="#hero"
          whileHover={{ scale: 1.05 }}
          className="font-black text-2xl tracking-wide"
        >
          <span className="text-cyan-400">&lt;</span>

          Mohammed

          <span className="text-violet-400">.</span>

          <span className="text-cyan-400">/&gt;</span>
        </motion.a>

        {/* Desktop */}

        <nav className="hidden lg:flex items-center gap-10">

          {links.map((link) => (

            <motion.a
              key={link.name}
              href={link.href}
              whileHover={{ y: -3 }}
            className={`
relative
transition
after:absolute
after:left-0
after:-bottom-2
after:h-[2px]
after:bg-[var(--color-accent-cyan)]
after:transition-all

${
  active === link.href.replace("#", "")
    ? "text-[var(--color-text)] after:w-full"
    : "text-[var(--color-muted)] hover:text-[var(--color-text)] after:w-0 hover:after:w-full"
}
`}
            >
              {link.name}
            </motion.a>

          ))}

        </nav>

        {/* Right-side controls: background picker + mobile menu button */}

        <div className="flex items-center gap-3 md:gap-4">

          <ThemeColorPicker />

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-[var(--color-text)] text-3xl"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: .25 }}
            className="
              lg:hidden
              backdrop-blur-2xl
              bg-[var(--color-surface-strong)]
              border-t
              border-[var(--color-border)]
            "
          >
            <nav className="flex flex-col p-6 gap-6">

              {links.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="
                    text-lg
                    text-[var(--color-text-secondary)]
                    hover:text-[var(--color-accent-cyan)]
                    transition
                  "
                >
                  {link.name}
                </a>

              ))}

            </nav>
          </motion.div>

        )}

      </AnimatePresence>

    </motion.header>
  );
}