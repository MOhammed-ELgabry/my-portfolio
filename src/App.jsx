import MainLayout from "./components/layout/MainLayout";

import Hero from "./sections/Hero";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Timeline from "./sections/Timeline";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";

export default function App() {
  return (
    <>
     <ScrollProgress />
     <BackToTop />
    <MainLayout>
      <Hero />
      <TechStack />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
    </MainLayout>
    </>
    
  );
}