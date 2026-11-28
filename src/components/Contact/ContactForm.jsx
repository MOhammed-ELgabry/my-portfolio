import { useState } from "react";
import { motion } from "framer-motion";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;
const FALLBACK_EMAIL = "mohammedelgabry187@gmail.com";

const initialValues = { name: "", email: "", message: "" };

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
  const [values, setValues] = useState(initialValues);
  const [gotcha, setGotcha] = useState("");
  // idle | sending | success | error
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot filled → silently treat as bot.
    if (gotcha) return;

    // No Formspree ID configured → fall back to the visitor's mail client
    // so the message is never lost.
    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio contact from ${values.name}`);
      const body = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
      );
      window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...values, _gotcha: gotcha }),
      });

      if (!res.ok) throw new Error(`Formspree responded with ${res.status}`);

      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <motion.form
      onSubmit={handleSubmit}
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
      <input
        name="name"
        placeholder="Your Name"
        required
        value={values.name}
        onChange={handleChange}
        className={fieldClasses}
      />

      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        value={values.email}
        onChange={handleChange}
        className={fieldClasses}
      />

      <textarea
        name="message"
        rows="6"
        placeholder="Message..."
        required
        value={values.message}
        onChange={handleChange}
        className={`${fieldClasses} resize-none`}
      />

      {/* Honeypot: hidden from humans, bots tend to fill it. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={gotcha}
        onChange={(e) => setGotcha(e.target.value)}
        style={{ display: "none" }}
      />

      <button
        type="submit"
        disabled={isSending}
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
          disabled:cursor-not-allowed
          disabled:opacity-60
          disabled:hover:bg-violet-600
        "
      >
        {isSending ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p role="status" className="text-sm text-emerald-400">
          Message sent — I'll get back to you soon.
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          Something went wrong. Please try again or email me directly.
        </p>
      )}
    </motion.form>
  );
}
