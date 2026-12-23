import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "../../config/site.config.js";
import Container from "../ui/Container.jsx";

export default function Footer() {
  const links = [
    { href: `mailto:${siteConfig.email}`, label: "Email", Icon: Mail, show: true },
    { href: siteConfig.linkedin, label: "LinkedIn", Icon: Linkedin, show: !!siteConfig.linkedin },
    { href: siteConfig.github, label: "GitHub", Icon: Github, show: !!siteConfig.github },
  ].filter((l) => l.show);

  return (
    <footer className="mt-24 border-t border-line py-10">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-muted">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <ul className="flex gap-3">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} className="block rounded-lg border border-line p-2 hover:border-accent">
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
