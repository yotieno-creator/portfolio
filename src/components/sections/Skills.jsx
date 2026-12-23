import { Code, Sparkles } from "lucide-react";
import { skillCategories } from "../../data/skills.js";
import Container from "../ui/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import Badge from "../ui/Badge.jsx";

// Maps the icon name stored in data to a component (keeps data free of imports).
const icons = { Sparkles, Code };

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <Container>
        <SectionHeading title="Skills" description="What I use in real work, and what I am still learning." />
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((c) => {
            const Icon = icons[c.icon] || Sparkles;
            return (
              <article key={c.id} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="flex items-center gap-2 text-xl"><Icon size={20} className="text-accent" /> {c.title}</h3>
                <p className="mt-2 text-muted">{c.description}</p>
                <h4 className="mt-5 font-semibold">Working experience</h4>
                <ul className="mt-2 space-y-2">
                  {c.working.map((s) => (
                    <li key={s.name}><span className="font-semibold">{s.name}.</span> <span className="text-muted">{s.use}</span></li>
                  ))}
                </ul>
                <h4 className="mt-5 font-semibold">Exploring</h4>
                <ul className="mt-2 flex flex-wrap gap-2">{c.exploring.map((e) => <li key={e}><Badge>{e}</Badge></li>)}</ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
