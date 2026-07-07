import { motion } from "framer-motion";

export default function Orbit({
  children,
  radius = 250,
  angle = 0,
  duration = 20,
}) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      animate={{
        rotate: 360,
      }}
      transition={{
        repeat: Infinity,
        ease: "linear",
        duration,
      }}
      style={{
        width: radius * 2,
        height: radius * 2,
        marginLeft: -radius,
        marginTop: -radius,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
          transformOrigin: "center",
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}