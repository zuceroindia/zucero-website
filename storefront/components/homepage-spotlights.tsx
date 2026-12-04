"use client";

import Image from "next/image";
import Link from "next/link";
import { useCMS } from "@/components/cms-provider";
import { SectionDivider } from "@/components/section-divider";
import { productPhotos } from "@/lib/catalog";

export function HomepageSpotlights() {
  const { config } = useCMS();
  const entries = (config.homepageSpotlights ?? []).filter((entry) => entry.enabled).flatMap((entry) => {
    const product = config.products.find(({ slug }) => slug === entry.productSlug);
    if (entry.productSlug && !product) return [];
    const photo = product ? productPhotos(product)[0] : undefined;
    return [{
      ...entry,
      title: entry.title || product?.name,
      body: entry.body || product?.description,
      href: entry.href || (product ? `/products/${product.slug}` : ""),
      image: entry.image || photo?.src,
      imageAlt: entry.imageAlt || (entry.image ? "" : photo?.label),
      buttonLabel: entry.buttonLabel || (product ? "Shop product" : "View offer"),
    }];
  });

  if (!entries.length) return null;
  return <section id="spotlights" className="section-shell homepage-spotlights">
    <SectionDivider title="Featured" />
    <div className="homepage-spotlight-grid">
      {entries.map((entry) => (
        <article key={entry.id} className="homepage-spotlight-card">
          {entry.image && <div className="homepage-spotlight-photo">
            <Image src={entry.image} alt={entry.imageAlt ?? ""} fill sizes="(max-width: 760px) 90vw, 42vw" />
          </div>}
          <div className="homepage-spotlight-copy">
            {entry.eyebrow && <p className="eyebrow">{entry.eyebrow}</p>}
            <h3>{entry.title}</h3>
            {entry.body && <p>{entry.body}</p>}
            {entry.href && <Link className="button button-dark" href={entry.href}>{entry.buttonLabel}</Link>}
          </div>
        </article>
      ))}
    </div>
  </section>;
}
