import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects.js";
import Container from "../ui/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import ProjectCard from "../ProjectCard.jsx";

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="text-muted">{label}:</span>
      {["All", ...options].map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`rounded-lg border px-3 py-1 text-sm ${value === o ? "border-accent bg-accent text-bg" : "border-line hover:border-accent"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

// featuredOnly: home page shows featured projects without filters. Otherwise show filters.
export default function ProjectsSection({ featuredOnly = false }) {
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("All");

  const categories = useMemo(() => [...new Set(projects.map((p) => p.category))], []);
  const techs = useMemo(() => [...new Set(projects.flatMap((p) => p.tech))].sort(), []);

  // Recomputed only when a filter changes.
  const visible = useMemo(() => {
    if (featuredOnly) return projects.filter((p) => p.featured);
    return projects.filter(
      (p) => (category === "All" || p.category === category) && (tech === "All" || p.tech.includes(tech))
    );
  }, [featuredOnly, category, tech]);

  return (
    <section id="projects" className="py-16">
      <Container>
        <SectionHeading title="Projects" description="Applications and research I have built, with AI-assisted development." />
        {!featuredOnly && (
          <div className="mb-8 space-y-3">
            <FilterGroup label="Category" options={categories} value={category} onChange={setCategory} />
            <FilterGroup label="Technology" options={techs} value={tech} onChange={setTech} />
          </div>
        )}
        {visible.length ? (
          <ul className="grid gap-6 sm:grid-cols-2">
            {visible.map((p) => <li key={p.slug} className="flex"><div className="w-full"><ProjectCard project={p} /></div></li>)}
          </ul>
        ) : (
          <p className="rounded-xl border border-line p-6 text-muted">No projects match these filters. Choose "All" to see everything.</p>
        )}
        {featuredOnly && (
          <Link to="/projects" className="mt-8 inline-block font-semibold text-accent underline">View all projects</Link>
        )}
      </Container>
    </section>
  );
}
