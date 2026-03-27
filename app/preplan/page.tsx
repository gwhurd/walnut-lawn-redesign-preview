import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { site } from '@/lib/site-data';

const steps = [
  'Start with a simple overview of why planning ahead matters.',
  'Offer a checklist and one primary form action instead of several competing links.',
  'Reassure visitors with plain-language explanations about costs, preferences, and reducing stress on family members.',
];

export default function PreplanPage() {
  return (
    <SiteShell>
      <Hero
        image={site.hero}
        eyebrow="Preplanning"
        title="Preplanning should feel calm, private, and straightforward."
        description="The revised layout narrows attention to one message and one next step, helping families move forward without friction."
        actions={<a className="button button-gold" href={site.phoneHref}>Call to preplan</a>}
      />
      <section className="section">
        <div className="container narrow-stack">
          {steps.map((step, index) => (
            <article key={step} className="timeline-row">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </article>
          ))}
          <div className="cta-panel">
            <h3>Better conversion pattern</h3>
            <p>Checklist, reassurance copy, and a single action can outperform a long list of equally weighted menu links.</p>
            <Link className="button button-dark" href="/contact">Contact Walnut Lawn</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
