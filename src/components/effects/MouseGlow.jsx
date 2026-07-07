import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [position, setPosition] = useState({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <div
        className="absolute w-96 h-96 rounded-full blur-[90px] transition-all duration-75 ease-out"
        style={{
          left: position.x - 192,
          top: position.y - 192,
          background: `
            radial-gradient(
              circle,
              rgba(255,255,255,.35) 0%,
              rgba(34,211,238,.25) 20%,
              rgba(124,58,237,.28) 45%,
              transparent 75%
            )
          `,
        }}
      />
    </div>
  );
}