import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { obituaryItems, site } from '@/lib/site-data';

export default function ObituariesPage() {
  return (
    <SiteShell>
      <Hero
        image={site.hero}
        eyebrow="Obituaries"
        title="A modern obituary hub with room for search, filters, and memorial actions."
        description="This concept page keeps the tone respectful while giving the listing area stronger spacing, hierarchy, and mobile friendliness."
      />
      <section className="section">
        <div className="container obituary-layout">
          <div className="search-shell">
            <input aria-label="Search obituaries" placeholder="Search obituary listings" />
          </div>
          <div className="obituary-grid">
            {obituaryItems.map((name) => (
              <article key={name} className="obituary-card">
                <p className="section-label">Recent tribute</p>
                <h3>{name}</h3>
                <p>Room for dates, service details, floral actions, and a cleaner path to condolences or memorial pages.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
