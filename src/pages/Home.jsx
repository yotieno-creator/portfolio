import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/sections/Hero.jsx";
import About from "../components/sections/About.jsx";
import Skills from "../components/sections/Skills.jsx";
import Tools from "../components/sections/Tools.jsx";
import ProjectsSection from "../components/sections/ProjectsSection.jsx";
import ContactPlaceholder from "../components/sections/ContactPlaceholder.jsx";

export default function Home() {
  const { hash } = useLocation();
  // Scroll to the section named in the URL hash (e.g. coming from a project page).
  useEffect(() => {
    document.title = "P.E.T Otieno Oyiro | AI Specialist";
    if (!hash) return window.scrollTo(0, 0);
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Tools />
      <ProjectsSection featuredOnly />
      <ContactPlaceholder />
    </>
  );
}
