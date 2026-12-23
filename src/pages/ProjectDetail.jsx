import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects.js";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import Badge from "../components/ui/Badge.jsx";
import NotFound from "./NotFound.jsx";

function Block({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl">{title}</h2>
      <div className="mt-2 max-w-2xl text-muted">{children}</div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];

  useEffect(() => {
    if (p) document.title = `${p.name} | P.E.T Otieno Oyiro`;
    window.scrollTo(0, 0);
  }, [p]);

  if (!p) return <NotFound />;
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <Container className="py-16">
      <Link to="/projects" className="text-accent underline">Back to all projects</Link>
      <p className="mt-6 text-muted">{p.category}</p>
      <h1 className="mt-1 text-3xl sm:text-5xl">{p.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{p.summary}</p>
      {p.image && <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" className="mt-8 w-full max-w-3xl rounded-xl border border-line" />}
      <ul className="mt-6 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t}><Badge>{t}</Badge></li>)}</ul>
      <div className="mt-6 flex flex-wrap gap-3">
        {p.live && <Button href={p.live} target="_blank" rel="noreferrer">Live demo</Button>}
        {p.github && <Button href={p.github} target="_blank" rel="noreferrer" variant="secondary">Source code</Button>}
      </div>
      {p.problem && <Block title="The problem">{p.problem}</Block>}
      {p.solution && <Block title="The solution">{p.solution}</Block>}
      {p.features.length > 0 && (
        <Block title="Key features"><ul className="list-disc pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></Block>
      )}
      {p.outcome && <Block title="Outcome">{p.outcome}</Block>}
      <nav aria-label="Project navigation" className="mt-12 flex justify-between gap-4 border-t border-line pt-6">
        {prev ? <Link to={`/projects/${prev.slug}`} className="text-accent underline">Previous: {prev.name}</Link> : <span />}
        {next ? <Link to={`/projects/${next.slug}`} className="text-right text-accent underline">Next: {next.name}</Link> : <span />}
      </nav>
    </Container>
  );
}
