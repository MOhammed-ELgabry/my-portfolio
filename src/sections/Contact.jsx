import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import Container from "../components/ui/Container";
import SectionTitle from "../components/ui/SectionTitle";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32"
    >
      <Container>

        <SectionTitle
          title="Let's Work Together"
          subtitle="I'm currently available for Frontend React opportunities and freelance projects."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-10
            "
          >
            <h3 className="text-3xl font-bold text-white">
              Get In Touch
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              Whether you have a project, freelance opportunity,
              or a frontend position, feel free to contact me.
            </p>

            <div className="mt-10 space-y-6">

              <a
                href="mailto:mohammedelgabry187@gmail.com"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition"
              >
                <FaEnvelope size={24} />
                mohammedelgabry187@gmail.com
              </a>

              <a
                href="https://github.com/MOhammed-ELgabry"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition"
              >
                <FaGithub size={24} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/mohammed-elgabry-94b052326"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition"
              >
                <FaLinkedin size={24} />
                LinkedIn
              </a>

            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-10
              space-y-6
            "
          >
            <input
              placeholder="Your Name"
              className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-cyan-400"
            />

            <input
              placeholder="Your Email"
              className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              placeholder="Message..."
              className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none resize-none focus:border-cyan-400"
            />

            <button
              className="
                w-full
                rounded-xl
                bg-violet-600
                py-4
                font-semibold
                transition
                hover:bg-violet-500
              "
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </Container>
    </section>
  );
}