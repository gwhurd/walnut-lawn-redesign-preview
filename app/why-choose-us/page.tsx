import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { highlights, site } from '@/lib/site-data';

export default function WhyChooseUsPage() {
  return (
    <SiteShell>
      <Hero
        image={site.familyPhoto}
        eyebrow="Why Choose Us"
        title="The strongest selling points deserve their own high-trust page."
        description="This page turns long homepage copy into a modern credibility section with cleaner reading flow and stronger visual rhythm."
      />
      <section className="section split-section">
        <div className="container split-grid">
          <div className="text-panel">
            <p className="section-label">Core differentiators</p>
            <h2>Designed to build trust quickly.</h2>
            <ul className="feature-list">
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="image-panel">
            <Image src={site.buildingPhoto} alt="Walnut Lawn Funeral Home exterior" width={900} height={700} className="panel-image" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
