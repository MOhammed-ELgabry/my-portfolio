import AnimatedBackground from "../effects/AnimatedBackground";
import MouseGlow from "../effects/MouseGlow";
import Stars from "../effects/Stars";
import Navbar from "../navbar/Navbar";
export default function MainLayout({ children }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">

      {/* Background */}
      <AnimatedBackground />

      {/* Stars */}
      <Stars />

      {/* Mouse */}
      <MouseGlow />

<Navbar />

      {/* Content */}
      <main className="relative z-20">
        {children}
      </main>

    </div>
  );
}