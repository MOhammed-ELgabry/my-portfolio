import { useEffect, useRef, useState } from "react";
import { HiOutlineColorSwatch } from "react-icons/hi";

import { useTheme } from "../../context/ThemeContext";

const SWATCHES = [
  { label: "Midnight (default)", value: "#050816" },
  { label: "Deep violet", value: "#160f2b" },
  { label: "Charcoal", value: "#111827" },
  { label: "Deep teal", value: "#062b2e" },
  { label: "Soft white", value: "#f8fafc" },
  { label: "Warm cream", value: "#f5f1e8" },
  { label: "Pale lavender", value: "#f1ecfb" },
];

function SwatchGrid({ bgColor, onPick }) {
  return (
    <div className="flex flex-wrap gap-3">
      {SWATCHES.map((swatch) => {
        const selected = bgColor.toLowerCase() === swatch.value;

        return (
          <button
            key={swatch.value}
            type="button"
            onClick={() => onPick(swatch.value)}
            aria-label={swatch.label}
            aria-pressed={selected}
            title={swatch.label}
            className={`
              h-9 w-9 shrink-0 rounded-full border-2 transition
              hover:scale-110
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-cyan)]
              ${selected ? "scale-110 border-[var(--color-accent-cyan)]" : "border-[var(--color-border)]"}
            `}
            style={{ background: swatch.value }}
          />
        );
      })}

      <label
        className="
          relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center
          rounded-full border-2 border-dashed border-[var(--color-border)]
          text-xs font-semibold text-[var(--color-muted)]
          transition hover:scale-110
        "
        title="Custom color"
      >
        +
        <input
          type="color"
          value={bgColor}
          onChange={(e) => onPick(e.target.value)}
          aria-label="Pick a custom background color"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </label>
    </div>
  );
}

export default function ThemeColorPicker() {
  const { bgColor, setBgColor } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Change background color"
        title="Change background color"
        className="
          flex h-10 w-10 items-center justify-center rounded-full
          border border-[var(--color-border)]
          bg-[var(--color-surface)]
          text-[var(--color-accent-cyan)]
          backdrop-blur-xl
          transition hover:scale-105
          focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-cyan)]
        "
      >
        <HiOutlineColorSwatch size={19} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Background color options"
          className="
            absolute right-0 z-50 mt-3 w-56
            rounded-2xl border border-[var(--color-border)]
            bg-[var(--color-surface-strong)]
            p-4 shadow-2xl backdrop-blur-2xl
          "
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[var(--color-muted)]">
            Background
          </p>

          <SwatchGrid bgColor={bgColor} onPick={setBgColor} />
        </div>
      )}
    </div>
  );
}