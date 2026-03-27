import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { site } from '@/lib/site-data';

const points = [
  'Dedicated landing page instead of a buried service sub-item.',
  'Plain-language sections for eligibility, honors, records, and package guidance.',
  'A prominent call to speak with staff for time-sensitive needs.',
];

export default function VeteransPage() {
  return (
    <SiteShell>
      <Hero
        image={site.buildingPhoto}
        eyebrow="Veterans"
        title="A focused veterans page makes an important strength easier to find."
        description="Because Walnut Lawn emphasizes veterans support, this page gives that audience a direct path instead of forcing them through several nested menus."
        actions={<Link className="button button-gold" href="/contact">Speak with Walnut Lawn</Link>}
      />
      <section className="section">
        <div className="container stacked-grid">
          {points.map((point) => (
            <article className="detail-card" key={point}>
              <p className="section-label">Veterans-first UX</p>
              <p>{point}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
