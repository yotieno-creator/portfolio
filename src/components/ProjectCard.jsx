import { Link } from "react-router-dom";
import { ImageOff } from "lucide-react";
import Badge from "./ui/Badge.jsx";

export default function ProjectCard({ project: p }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      {p.image ? (
        <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" width="640" height="360" className="aspect-video w-full object-cover" />
      ) : (
        <div className="flex aspect-video w-full items-center justify-center bg-bg text-muted" role="img" aria-label="Screenshot not added yet">
          <ImageOff size={32} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">{p.category}</p>
        <h3 className="mt-1 text-lg"><Link to={`/projects/${p.slug}`} className="hover:text-accent">{p.name}</Link></h3>
        <p className="mt-2 flex-1 text-muted">{p.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t}><Badge>{t}</Badge></li>)}</ul>
        <div className="mt-4 flex flex-wrap gap-4 font-semibold">
          <Link to={`/projects/${p.slug}`} className="text-accent underline">Details</Link>
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="text-accent underline">Live demo</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="text-accent underline">Source code</a>}
        </div>
      </div>
    </article>
  );
}
