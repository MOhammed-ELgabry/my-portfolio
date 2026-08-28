
import MainLayout from "../components/layout/MainLayout";

import Hero from "../components/hero/Hero";

import TechStack from "../components/TechStack/TechStack";

import Projects from "../components/Projects/Projects";

import Experience from "../components/experience/Experience";

import Contact from "../components/Contact/Contact";

import Footer from "../components/layout/Footer";



export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </MainLayout>
  );
}