import { motion } from "framer-motion";

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import ProjectCard from "../components/Projects/ProjectCard";

import { projects } from "../data/projects";

export default function Projects() {
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="Featured Projects"
          subtitle="A selection of projects that demonstrate my frontend and full-stack development skills."
        />

        {/* Featured Project */}

        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="mt-16"
          >
            <ProjectCard
              project={featured}
              featured
            />
          </motion.div>
        )}

        {/* Other Projects */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            mt-12
            grid
            md:grid-cols-2
            gap-8
          "
        >
          {others.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </motion.div>

      </Container>
    </section>
  );
}