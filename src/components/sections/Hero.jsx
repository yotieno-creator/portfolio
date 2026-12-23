import { User } from "lucide-react";
import { siteConfig } from "../../config/site.config.js";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";

const dot = { open: "bg-emerald-500", limited: "bg-amber-500", unavailable: "bg-rose-500" };

export default function Hero() {
  const { availability: a } = siteConfig;
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-sm text-muted">
            <span className={`h-2 w-2 rounded-full ${dot[a.status]}`} aria-hidden="true" />
            {a.label}
          </p>
          <h1 className="mt-6 text-4xl sm:text-6xl">{siteConfig.name}</h1>
          <p className="mt-2 font-display text-xl text-accent sm:text-2xl">{siteConfig.title}</p>
          <p className="mt-6 max-w-xl text-lg">{siteConfig.headline}</p>
          <p className="mt-3 max-w-xl text-muted">{siteConfig.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/#projects">View my work</Button>
            <Button to="/#contact" variant="secondary">Get in touch</Button>
          </div>
        </div>
        <div className="mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-2xl border border-line bg-surface">
          {siteConfig.photo ? (
            <img src={siteConfig.photo} alt={`Portrait of ${siteConfig.name}`} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted" role="img" aria-label="Portrait placeholder">
              <User size={64} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
