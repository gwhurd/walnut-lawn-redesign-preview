import Image from 'next/image';
import { Hero } from '@/components/Hero';
import { SiteShell } from '@/components/SiteShell';
import { site } from '@/lib/site-data';

export default function ContactPage() {
  return (
    <SiteShell>
      <Hero
        image={site.buildingPhoto}
        eyebrow="Contact"
        title="Contact information should be one of the fastest-loading, easiest pages on the site."
        description="The redesign strips away duplication and emphasizes address, phone, directions, and a simple contact form layout."
        actions={
          <>
            <a className="button button-gold" href={site.phoneHref}>Call {site.phoneDisplay}</a>
            <a className="button button-light" href={site.maps} target="_blank" rel="noreferrer">Get Directions</a>
          </>
        }
      />
      <section className="section">
        <div className="container split-grid">
          <div className="location-card">
            <strong>{site.name}</strong>
            <p>{site.address1}<br />{site.cityStateZip}</p>
            <p>{site.phoneDisplay}</p>
            <div className="location-actions">
              <a className="button button-dark" href={site.phoneHref}>Call Now</a>
              <a className="button button-light-outline" href={site.maps} target="_blank" rel="noreferrer">Open Maps</a>
            </div>
          </div>
          <div className="image-panel">
            <Image src={site.buildingPhoto} alt="Walnut Lawn Funeral Home building" width={900} height={700} className="panel-image" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
