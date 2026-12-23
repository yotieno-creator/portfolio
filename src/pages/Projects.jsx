import { useEffect } from "react";
import ProjectsSection from "../components/sections/ProjectsSection.jsx";

export default function Projects() {
  useEffect(() => { document.title = "Projects | P.E.T Otieno Oyiro"; window.scrollTo(0, 0); }, []);
  return <ProjectsSection />;
}
