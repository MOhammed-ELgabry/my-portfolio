import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-32">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">

        <div>

          <h2 className="text-2xl font-black text-[var(--color-text)]">
            <span className="text-[var(--color-accent-cyan)]">&lt;</span>

            Mohammed

            <span className="text-[var(--color-accent-violet)]">.</span>

            <span className="text-[var(--color-accent-cyan)]">/&gt;</span>
          </h2>

          <p className="text-[var(--color-text-secondary)] mt-2">
            Frontend React Developer
          </p>

        </div>

        <div className="flex gap-6 text-2xl text-[var(--color-text)]">

          <a
            href="https://github.com/MOhammed-ELgabry"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--color-accent-cyan)] transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/mohammed-elgabry-94b052326"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--color-accent-cyan)] transition"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="border-t border-[var(--color-border)] py-6 text-center text-[var(--color-muted)]">

        Made with <FaHeart className="inline text-pink-500" /> by Mohammed Elgabry © 2026

      </div>

    </footer>
  );
}