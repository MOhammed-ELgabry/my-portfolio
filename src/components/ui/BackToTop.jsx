import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>

      {show && (

        <motion.button
          initial={{ opacity: 0, scale: .5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: .5, y: 50 }}
          transition={{ duration: .3 }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="
            fixed
            bottom-8
            right-8
            z-[999]
            h-14
            w-14
            rounded-full
            bg-gradient-to-r
            from-cyan-500
            to-violet-600
            text-white
            shadow-[0_0_30px_rgba(34,211,238,.5)]
            transition
            hover:scale-110
          "
        >
          <FaArrowUp className="mx-auto" />
        </motion.button>

      )}

    </AnimatePresence>
  );
}