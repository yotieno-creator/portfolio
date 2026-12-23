import { toolGroups } from "../../data/tools.js";
import Container from "../ui/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

export default function Tools() {
  return (
    <section id="tools" className="py-16">
      <Container>
        <SectionHeading title="AI tools and platforms" description="The tools in my workflow and how I use each one." />
        <div className="grid gap-6 sm:grid-cols-2">
          {toolGroups.map((g) => (
            <div key={g.title}>
              <h3 className="text-lg">{g.title}</h3>
              <ul className="mt-3 space-y-3">
                {g.items.map((t) => (
                  <li key={t.name} className="rounded-lg border border-line bg-surface px-4 py-3">
                    <span className="font-semibold">{t.name}</span>
                    <p className="text-muted">{t.use}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
