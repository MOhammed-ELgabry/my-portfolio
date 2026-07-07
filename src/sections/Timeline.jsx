import { motion } from "framer-motion";

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";
import TimelineItem from "../components/Timeline/TimelineItem";

import { experience } from "../data/experience";

export default function Timeline() {
  return (
    <section
      id="experience"
      className="py-32"
    >
      <Container>

        <SectionTitle
          title="Experience"
          subtitle="My learning journey and professional development."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            mt-16
            max-w-4xl
            mx-auto
          "
        >
          {experience.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
            />
          ))}
        </motion.div>

      </Container>
    </section>
  );
}