import Image from 'next/image';
import { ReactNode } from 'react';

export function Hero({
  image,
  eyebrow,
  title,
  description,
  actions,
}: {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <section className="hero hero-short">
      <Image src={image} alt="Walnut Lawn Funeral Home" fill priority className="hero-image" sizes="100vw" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
    </section>
  );
}
