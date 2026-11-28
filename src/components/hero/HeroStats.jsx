// import CountUp from "react-countup";
import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { techStack } from "../../data/techStack";

// Projects/Technologies counts are derived from the actual data files
// instead of hardcoded, so they can never drift out of sync with what the
// site actually shows.
const stats = [
  {
    number: projects.length,
    suffix: "+",
    title: "Projects",
  },
  {
    number: 2,
    suffix: "+",
    title: "Years",
  },
  {
    number: 100,
    suffix: "%",
    title: "Responsive",
  },
  {
    number: techStack.length,
    suffix: "+",
    title: "Technologies",
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 pt-10">

      {stats.map((item, index) => (

        <motion.div
          key={index}
          whileHover={{
            y: -8,
            scale: 1.05,
          }}
          transition={{
            duration: .25,
          }}
          className="
          stat-card
            rounded-2xl
            border
            border-[var(--color-border)]
            bg-[var(--color-surface)]
            backdrop-blur-xl
            p-5
            text-center
            shadow-lg
            hover:shadow-cyan-500/20
            transition-all
          "
        >
         {/* <h2 className="text-3xl font-black text-[var(--color-accent-cyan)]">
  <CountUp
    end={item.number}
    suffix={item.suffix}
    duration={2}
    enableScrollSpy
    scrollSpyOnce
  />
</h2> */}

<h2 className="text-3xl font-black text-[var(--color-accent-cyan)]">
  {item.number}{item.suffix}
</h2>

          <p className="mt-2 text-[var(--color-muted)] text-sm">

            {item.title}

          </p>

        </motion.div>

      ))}

    </div>
  );
}