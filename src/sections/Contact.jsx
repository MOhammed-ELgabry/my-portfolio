// import { motion } from "framer-motion";
// import {
//   FaGithub,
//   FaLinkedin,
//   FaEnvelope,
// } from "react-icons/fa";

// import Container from "../components/ui/Container";
// import SectionTitle from "../components/ui/SectionTitle";

// export default function Contact() {
//   return (
//     <section
//       id="contact"
//       className="py-32"
//     >
//       <Container>

//         <SectionTitle
//           title="Let's Work Together"
//           subtitle="I'm currently available for Frontend React opportunities and freelance projects."
//         />

//         <div className="mt-16 grid lg:grid-cols-2 gap-12">

//           {/* Left */}

//           <motion.div
//             initial={{ opacity: 0, x: -60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="
//               rounded-3xl
//               border
//               border-white/10
//               bg-white/5
//               backdrop-blur-xl
//               p-10
//             "
//           >
//             <h3 className="text-3xl font-bold text-white">
//               Get In Touch
//             </h3>

//             <p className="mt-6 leading-8 text-gray-400">
//               Whether you have a project, freelance opportunity,
//               or a frontend position, feel free to contact me.
//             </p>

//             <div className="mt-10 space-y-6">

//               <a
//                 href="mailto:mohammedelgabry187@gmail.com"
//                 className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition"
//               >
//                 <FaEnvelope size={24} />
//                 mohammedelgabry187@gmail.com
//               </a>

//               <a
//                 href="https://github.com/MOhammed-ELgabry"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition"
//               >
//                 <FaGithub size={24} />
//                 GitHub
//               </a>

//               <a
//                 href="https://linkedin.com/in/mohammed-elgabry-94b052326"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="flex items-center gap-4 text-gray-300 hover:text-cyan-400 transition"
//               >
//                 <FaLinkedin size={24} />
//                 LinkedIn
//               </a>

//             </div>

//           </motion.div>

//           {/* Right */}

//           <motion.form
//             initial={{ opacity: 0, x: 60 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="
//               rounded-3xl
//               border
//               border-white/10
//               bg-white/5
//               backdrop-blur-xl
//               p-10
//               space-y-6
//             "
//           >
//             <input
//               placeholder="Your Name"
//               className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-cyan-400"
//             />

//             <input
//               placeholder="Your Email"
//               className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-cyan-400"
//             />

//             <textarea
//               rows="6"
//               placeholder="Message..."
//               className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none resize-none focus:border-cyan-400"
//             />

//             <button
//               className="
//                 w-full
//                 rounded-xl
//                 bg-violet-600
//                 py-4
//                 font-semibold
//                 transition
//                 hover:bg-violet-500
//               "
//             >
//               Send Message
//             </button>

//           </motion.form>

//         </div>

//       </Container>
//     </section>
//   );
// }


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
      className="py-24 md:py-32"
    >
      <Container>

        <SectionTitle
          title="Let's Work Together"
          subtitle="I'm currently available for Frontend React opportunities and freelance projects."
        />

        <div className="mt-12 md:mt-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-2xl
              md:rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-6
              md:p-10
              flex
              flex-col
              justify-center
            "
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Get In Touch
            </h3>

            <p className="mt-4 md:mt-6 text-base md:text-lg leading-7 md:leading-8 text-gray-400">
              Whether you have a project, freelance opportunity,
              or a frontend position, feel free to contact me.
            </p>

            <div className="mt-8 md:mt-10 space-y-5 md:space-y-6">

              <a
                href="mailto:mohammedelgabry187@gmail.com"
                className="
                  flex
                  items-center
                  gap-4
                  text-gray-300
                  hover:text-cyan-400
                  transition
                  break-all
                "
              >
                <FaEnvelope className="text-cyan-400 text-2xl flex-shrink-0" />

                <span className="text-sm md:text-base">
                  mohammedelgabry187@gmail.com
                </span>
              </a>

              <a
                href="https://github.com/MOhammed-ELgabry"
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  items-center
                  gap-4
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
              >
                <FaGithub className="text-cyan-400 text-2xl flex-shrink-0" />

                <span className="text-sm md:text-base">
                  GitHub
                </span>
              </a>

              <a
                href="https://linkedin.com/in/mohammed-elgabry-94b052326"
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  items-center
                  gap-4
                  text-gray-300
                  hover:text-cyan-400
                  transition
                "
              >
                <FaLinkedin className="text-cyan-400 text-2xl flex-shrink-0" />

                <span className="text-sm md:text-base">
                  LinkedIn
                </span>
              </a>

            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="
              rounded-2xl
              md:rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-6
              md:p-10
              space-y-5
              md:space-y-6
            "
          >
            <input
              placeholder="Your Name"
              className="
                w-full
                rounded-xl
                bg-white/5
                border
                border-white/10
                p-3
                md:p-4
                outline-none
                transition
                focus:border-cyan-400
              "
            />

            <input
              placeholder="Your Email"
              className="
                w-full
                rounded-xl
                bg-white/5
                border
                border-white/10
                p-3
                md:p-4
                outline-none
                transition
                focus:border-cyan-400
              "
            />

            <textarea
              rows="6"
              placeholder="Message..."
              className="
                w-full
                rounded-xl
                bg-white/5
                border
                border-white/10
                p-3
                md:p-4
                outline-none
                resize-none
                transition
                focus:border-cyan-400
              "
            />

            <button
              className="
                w-full
                rounded-xl
                bg-violet-600
                py-3.5
                md:py-4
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