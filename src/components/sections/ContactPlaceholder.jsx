import { siteConfig } from "../../config/site.config.js";
import Container from "../ui/Container.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

// Temporary: shows the email address only. Stage 9 adds the real form and backend.
export default function ContactPlaceholder() {
  return (
    <section id="contact" className="py-16">
      <Container>
        <SectionHeading title="Contact" description="For freelance work, collaborations or opportunities, email me directly." />
        <a href={`mailto:${siteConfig.email}`} className="text-lg font-semibold text-accent underline">{siteConfig.email}</a>
      </Container>
    </section>
  );
}
