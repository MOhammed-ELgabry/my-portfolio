// import { motion } from "framer-motion";
// import Tilt from "react-parallax-tilt";

// import FloatingIcons from "./FloatingIcons";
// import GlassCard from "../ui/GlassCard";

// import profile from "../../assets/images/IMG-20220724-WA0199.jpg";

// export default function HeroImage() {
//   return (
//     <motion.div
//       initial={{
//         opacity: 0,
//         x: 80,
//       }}
//       animate={{
//         opacity: 1,
//         x: 0,
//         y: [0, -10, 0],
//       }}
//       transition={{
//         opacity: {
//           duration: 1,
//         },
//         x: {
//           duration: 1,
//         },
//         y: {
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//         },
//       }}
//       className="flex justify-center"
//     >
//       <motion.div
//         whileHover={{
//           scale: 1.02,
//         }}
//         transition={{
//           duration: 0.35,
//         }}
//       >
//         <Tilt
//           tiltMaxAngleX={10}
//           tiltMaxAngleY={10}
//           perspective={1200}
//           transitionSpeed={1500}
//           scale={1.03}
//           glareEnable
//           glareMaxOpacity={0.15}
//           glareColor="#ffffff"
//           glarePosition="all"
//         >
//           <GlassCard className="relative p-8 overflow-visible">

//             {/* Aurora Glow */}
//             <motion.div
//               whileHover={{
//                 scale: 1.08,
//                 opacity: 1,
//               }}
//               transition={{
//                 duration: 0.4,
//               }}
//               className="
//                 absolute
//                 inset-0
//                 rounded-3xl
//                 bg-gradient-to-br
//                 from-cyan-400/25
//                 via-purple-500/25
//                 to-pink-500/25
//                 blur-2xl
//               "
//             />

//             {/* Floating Icons */}
//             <FloatingIcons />

//             {/* Animated Border */}
//             <div className="animated-border">

//               <div className="overflow-hidden rounded-[26px] bg-[#050816]">

//                 <motion.img
//                   src={profile}
//                   alt="Mohammed Elgabry"
//                   draggable={false}
//                   whileHover={{
//                     scale: 1.03,
//                   }}
//                   transition={{
//                     duration: 0.4,
//                   }}
//                   className="
//                     relative
//                     w-[300px]
//                     md:w-[350px]
//                     xl:w-[380px]
//                     h-auto
//                     object-cover
//                     select-none
//                   "
//                 />

//               </div>

//             </div>

//           </GlassCard>
//         </Tilt>
//       </motion.div>
//     </motion.div>
//   );
// }


import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import FloatingIcons from "./FloatingIcons";
import GlassCard from "../ui/GlassCard";

import profile from "../../assets/images/IMG-20220724-WA0199.jpg";

export default function HeroImage() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 80,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: {
          duration: 1,
        },
        x: {
          duration: 1,
        },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="
        flex
        justify-center
        order-1
        lg:order-2
      "
    >
      <motion.div
        whileHover={{
          scale: 1.02,
        }}
        transition={{
          duration: .35,
        }}
      >
        <Tilt
          tiltMaxAngleX={10}
          tiltMaxAngleY={10}
          perspective={1200}
          transitionSpeed={1500}
          scale={1.03}
          glareEnable
          glareMaxOpacity={0.15}
          glareColor="#ffffff"
          glarePosition="all"
        >
          <GlassCard
            className="
              relative
              overflow-visible
              p-5
              md:p-8
            "
          >
            <motion.div
              whileHover={{
                scale: 1.06,
              }}
              transition={{
                duration: .35,
              }}
              className="
                absolute
                inset-0
                rounded-3xl
                bg-gradient-to-br
                from-cyan-400/20
                via-purple-500/20
                to-pink-500/20
                blur-3xl
              "
            />

            <FloatingIcons />

            <div className="animated-border">

              <div className="overflow-hidden rounded-[26px] bg-[var(--color-bg)] transition-colors duration-300">

                <motion.img
                  src={profile}
                  alt="Mohammed Elgabry"
                  draggable={false}
                  whileHover={{
                    scale: 1.03,
                  }}
                  transition={{
                    duration: .35,
                  }}
                  className="
                    relative

                    w-[240px]
                    sm:w-[270px]
                    md:w-[340px]
                    xl:w-[390px]

                    h-auto
                    object-cover
                    select-none
                  "
                />

              </div>

            </div>

          </GlassCard>
        </Tilt>
      </motion.div>
    </motion.div>
  );
}