import { Download } from "lucide-react";
import { about } from "../../data/about.js";
import { siteConfig } from "../../config/site.config.js";
import Container from "../ui/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import Button from "../ui/Button.jsx";
import Badge from "../ui/Badge.jsx";

export default function About() {
  return (
    <section id="about" className="py-16">
      <Container>
        <SectionHeading title="About me" />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-lg">{about.summary}</p>
            <p className="text-muted">{about.journey}</p>
            <p className="text-muted">{about.approach}</p>
          </div>
          <div>
            <h3 className="text-lg">Interests</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {about.interests.map((i) => <li key={i}><Badge>{i}</Badge></li>)}
            </ul>
            {siteConfig.cvPath && (
              <Button href={siteConfig.cvPath} download variant="secondary" className="mt-6">
                <Download size={18} /> Download CV
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
