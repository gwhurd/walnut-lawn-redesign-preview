import Image from 'next/image';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { serviceCards, site } from '@/lib/site-data';

const detailBlocks = [
  {
    title: 'Guided first arrangements',
    text: 'The page structure assumes families need reassurance first, then options, pricing pathways, and next steps in that order.',
  },
  {
    title: 'Burial and cremation options',
    text: 'Service categories are separated into scannable cards so the visitor can understand what fits their needs without reading dense paragraphs.',
  },
  {
    title: 'Personalization and receptions',
    text: 'High-value differentiators like catered gatherings, keepsakes, and tribute planning are surfaced earlier in the journey.',
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      <Hero
        image={site.servicePhoto}
        eyebrow="Services"
        title="Service pages that explain choices without overwhelming families."
        description="This section is redesigned around clarity: what each option is, who it serves best, and what a family should do next."
        actions={<Link className="button button-gold" href="/contact">Talk with the staff</Link>}
      />
      <section className="section">
        <div className="container service-grid">
          {serviceCards.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.blurb}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section split-section">
        <div className="container stacked-grid">
          {detailBlocks.map((item) => (
            <article key={item.title} className="detail-card">
              <p className="section-label">Designed for speed</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
