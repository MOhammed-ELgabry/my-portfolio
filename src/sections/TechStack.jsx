import { motion } from "framer-motion";

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import TechCard from "../components/TechStack/TechCard";

import { techStack } from "../data/techStack";

export default function TechStack() {
  return (
    <section
      id="tech"
      className="py-32"
    >
      <Container>

        <SectionTitle
          title="Tech Stack"
          subtitle="Technologies I use to build modern, scalable and high-performance web applications."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="
            mt-16
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
            gap-6
          "
        >
          {techStack.map((tech) => (
            <TechCard
              key={tech.name}
              tech={tech}
            />
          ))}
        </motion.div>

      </Container>
    </section>
  );
}