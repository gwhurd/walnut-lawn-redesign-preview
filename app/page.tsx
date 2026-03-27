import Image from 'next/image';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { highlights, obituaryItems, serviceCards, site } from '@/lib/site-data';

export default function HomePage() {
  return (
    <SiteShell>
      <Hero
        image={site.hero}
        eyebrow="Springfield, Missouri"
        title="A faster, calmer funeral home website built for families under stress."
        description="This redesign keeps Walnut Lawn's existing logo, colors, and photography while replacing clutter with clear paths to obituaries, services, planning, and immediate contact."
        actions={(
          <>
            <Link className="button button-gold" href="/obituaries">View Obituaries</Link>
            <Link className="button button-light" href="/preplan">Start Preplanning</Link>
          </>
        )}
      />

      <section className="section intro-card-wrap">
        <div className="container intro-card">
          <div>
            <p className="section-label">Redesign direction</p>
            <h2>Modern aesthetics without losing the funeral home's warmth.</h2>
          </div>
          <p>
            The homepage now leads with the most urgent tasks first, uses stronger spacing and typography, and removes the heavy rotating-slider feel in favor of a confident single-message hero.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container stat-grid">
          <article className="stat-card"><strong>Family-owned</strong><span>Rooted in Springfield with a more personal presentation.</span></article>
          <article className="stat-card"><strong>On-site crematory</strong><span>Promoted as a primary differentiator, not buried in long copy.</span></article>
          <article className="stat-card"><strong>Veterans focus</strong><span>Given its own pathway and dedicated page for clearer discovery.</span></article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Services</p>
            <h2>Simple pathways that feel immediate on desktop and mobile.</h2>
          </div>
          <div className="service-grid">
            {serviceCards.map((service) => (
              <article key={service.title} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.blurb}</p>
                <Link href="/services">Explore services</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section split-section">
        <div className="container split-grid">
          <div className="image-panel">
            <Image src={site.familyPhoto} alt="Walnut Lawn Funeral Home leadership" width={736} height={504} className="panel-image" />
          </div>
          <div className="text-panel">
            <p className="section-label">Why choose Walnut Lawn</p>
            <h2>The trust signals are still here. They are just easier to absorb now.</h2>
            <p>
              Instead of a long wall of copy, this version organizes Walnut Lawn's strongest differentiators into readable blocks with generous spacing and cleaner visual hierarchy.
            </p>
            <ul className="feature-list">
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <Link className="button button-dark" href="/why-choose-us">See the full story</Link>
          </div>
        </div>
      </section>

      <section className="section accent-section">
        <div className="container accent-grid">
          <div>
            <p className="section-label">Recent obituaries</p>
            <h2>A cleaner obituary experience feels respectful and easy to browse.</h2>
            <p>Featured listings, search, and support actions can be prioritized without forcing visitors through dense side navigation.</p>
          </div>
          <div className="obit-preview-grid">
            {obituaryItems.slice(0, 6).map((name) => (
              <div key={name} className="obit-chip">{name}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-banner">
          <div>
            <p className="section-label">Ready to expand this concept?</p>
            <h2>This starter now includes Home, Services, Preplanning, Veterans, Why Choose Us, Obituaries, and Contact pages.</h2>
          </div>
          <div className="cta-banner-actions">
            <Link className="button button-dark" href="/contact">View contact page</Link>
            <Link className="button button-light-outline" href="/services">Browse all pages</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
