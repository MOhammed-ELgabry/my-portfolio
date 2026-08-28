// Star positions are generated once, at module load — not inside the
// component's render — so the component itself stays a pure function of its
// props. (This also fixes a pre-existing lint error: calling Math.random()
// inside render/useMemo is flagged as an impure render by react-hooks.)
const STARS = Array.from({ length: 180 }).map((_, index) => ({
  id: index,
  size: Math.random() * 3 + 1,
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 3,
}));

export default function Stars() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {STARS.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full animate-pulse transition-colors duration-300"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            opacity: 0.8,
            background: "var(--color-star)",
          }}
        />
      ))}
    </div>
  );
}