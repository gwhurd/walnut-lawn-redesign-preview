import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import { nav, site } from '@/lib/site-data';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <p>{site.phoneDisplay}</p>
          <div className="topbar-links">
            <a href={site.flowerShop} target="_blank" rel="noreferrer">Send Flowers</a>
            <Link href="/obituaries">Obituaries</Link>
            <Link href="/contact">Directions</Link>
          </div>
        </div>
      </header>

      <nav className="nav-shell">
        <div className="container nav-inner">
          <Link href="/" className="brand" aria-label="Walnut Lawn Funeral Home home">
            <Image src={site.logo} alt="Walnut Lawn Funeral Home logo" width={530} height={131} priority />
          </Link>
          <div className="nav-links">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </div>
          <a className="button button-dark desktop-cta" href={site.phoneHref}>Call Now</a>
        </div>
      </nav>

      {children}

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Image src={site.logo} alt="Walnut Lawn Funeral Home logo" width={260} height={64} />
            <p className="footer-copy">{site.name}</p>
            <p>{site.address1}<br />{site.cityStateZip}</p>
          </div>
          <div>
            <h3>Quick links</h3>
            <div className="footer-links">
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>{item.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Need immediate help?</h3>
            <p>Clear calls to action, lighter pages, and faster mobile performance make this redesign feel calmer in urgent moments.</p>
            <div className="footer-actions">
              <a className="button button-gold" href={site.phoneHref}>Call {site.phoneDisplay}</a>
              <a className="button button-light-outline" href={site.maps} target="_blank" rel="noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
