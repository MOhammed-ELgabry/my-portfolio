import { motion } from "framer-motion";

const fieldClasses = `
  w-full
  rounded-xl
  bg-[var(--color-surface)]
  border
  border-[var(--color-border)]
  p-3
  md:p-4
  text-[var(--color-text)]
  outline-none
  transition
  placeholder:text-[var(--color-muted)]
  focus:border-cyan-400
`;

export default function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="
        rounded-2xl
        md:rounded-3xl
        border
        border-[var(--color-border)]
        bg-[var(--color-surface)]
        backdrop-blur-xl
        p-6
        md:p-10
        space-y-5
        md:space-y-6
      "
    >
      <input placeholder="Your Name" className={fieldClasses} />

      <input placeholder="Your Email" className={fieldClasses} />

      <textarea
        rows="6"
        placeholder="Message..."
        className={`${fieldClasses} resize-none`}
      />

      <button
        className="
          w-full
          rounded-xl
          bg-violet-600
          py-3.5
          md:py-4
          font-semibold
          text-white
          transition
          hover:bg-violet-500
        "
      >
        Send Message
      </button>
    </motion.form>
  );
}