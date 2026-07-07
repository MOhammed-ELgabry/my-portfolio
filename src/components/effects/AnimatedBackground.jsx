export default function AnimatedBackground() {
  return (
    <>
      {/* Base */}
      { <div className="fixed inset-0 -z-50 bg-[#050816]" /> }

      {/* Aurora 1 */}
      <div className="aurora aurora-purple" />

      {/* Aurora 2 */}
      <div className="aurora aurora-cyan" />

      {/* Aurora 3 */}
      <div className="aurora aurora-pink" />

      {/* Noise */}
      <div className="noise" />
    </>
  );
}