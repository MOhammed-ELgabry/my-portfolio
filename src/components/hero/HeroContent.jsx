import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import HeroActions from "./HeroActions";
import HeroStats from "./HeroStats";
import SocialLinks from "./SocialLinks";
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};
export default function HeroContent() {
      

  return (
   <motion.div
  variants={containerVariants}
  initial="hidden"
  animate="show"
  className="space-y-8"
>
      {/* Welcome */}

      <motion.p
  variants={itemVariants}
  className="uppercase tracking-[8px] text-[var(--color-accent-cyan)] font-medium"
>
  Welcome To My Portfolio
</motion.p>
      

      <motion.h1
  variants={itemVariants}
  className="text-5xl md:text-7xl font-black leading-tight"
>
  Mohammed
  <br />
 <span
  className="
    animated-gradient-text
    bg-gradient-to-r
    from-cyan-400
    via-purple-400
    to-pink-500
    bg-clip-text
    text-transparent
  "
>
  Elgabry
</span>
</motion.h1>

    

      {/* Typing */}


<motion.div variants={itemVariants}>
  <TypeAnimation
    sequence={[
      "Frontend React Developer",
      2000,
      "TypeScript Developer",
      2000,
      "Building Full-Stack Apps",
      2000,
      "Building Modern UI",
      2000,
    ]}
    wrapper="h2"
    speed={45}
    repeat={Infinity}
    className="text-2xl md:text-3xl text-[var(--color-text-secondary)] font-semibold"
  />
</motion.div>
     

      {/* Description */}

<motion.p
  variants={itemVariants}
  className="text-[var(--color-text-secondary)] text-lg leading-8 max-w-xl"
>
  Frontend React Developer building modern, scalable and secure
  web applications with React, TypeScript and Tailwind CSS —
  backed by a strong full-stack foundation across Node.js,
  NestJS, Prisma and PostgreSQL.
</motion.p>


      <motion.div variants={itemVariants}>
  <HeroActions />
</motion.div>

     <motion.div variants={itemVariants}>
  <SocialLinks />
</motion.div>
 
   <motion.div variants={itemVariants}>
  <HeroStats />
</motion.div>
    </motion.div>
  );
}