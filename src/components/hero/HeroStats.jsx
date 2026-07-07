import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  {
    number: 12,
    suffix: "+",
    title: "Projects",
  },
  {
    number: 1,
    suffix: "+",
    title: "Years",
  },
  {
    number: 100,
    suffix: "%",
    title: "Responsive",
  },
  {
    number: 24,
    suffix: "/7",
    title: "Learning",
  },
];

export default function HeroStats() {
  console.log(CountUp);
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
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-5
            text-center
            shadow-lg
            hover:shadow-cyan-500/20
            transition-all
          "
        >
         <h2 className="text-3xl font-black text-cyan-400">
  {item.number}
  {item.suffix}
</h2>

          <p className="mt-2 text-gray-400 text-sm">

            {item.title}

          </p>

        </motion.div>

      ))}

    </div>
  );
}