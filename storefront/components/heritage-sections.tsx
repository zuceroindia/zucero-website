"use client";

import Image from "next/image";
import Link from "next/link";
import { defaultHomepageEditorial, defaultJournal, type HomepageSection } from "@/lib/site-content";
import { formatPrice } from "@/lib/catalog";
import { useCMS } from "@/components/cms-provider";
import { SectionDivider } from "@/components/section-divider";
import { EditorialParagraphs } from "@/components/editorial-paragraphs";
import type { CMSSectionLayout } from "@/lib/cms";
import { CMSSectionFrame, centeredLayout, cmsSectionStyle } from "@/components/cms-section-frame";

function panoramaSize(layout?: CMSSectionLayout) {
  return {
    minHeight: layout?.imageHeightPx || undefined,
    height: layout?.imageHeightPx || undefined,
    width: layout?.imageWidthPx || undefined,
    maxWidth: layout?.imageWidthPx ? "100%" : undefined,
    marginInline: layout?.imageWidthPx ? "auto" : undefined,
  };
}

function PhilosophySection() {
  const { config } = useCMS();
  const layout = config.sectionLayouts?.["homepage.philosophy"];
  return <div className="heritage">
    <section id="philosophy" className="heritage-philosophy">
      <SectionDivider title="Our Philosophy" />
      <CMSSectionFrame layout={centeredLayout(layout)}>
        <h2>{config.homepage.philosophyHeading || "We believe in leaving good things alone."}</h2>
        {config.homepage.philosophyPoints.map((point, index) => <p key={index}>{point}</p>)}
      </CMSSectionFrame>
    </section>
  </div>;
}

export function CollectionSection() {
  const { config } = useCMS();
  const products = config.products;
  const layout = config.sectionLayouts?.["homepage.collection"];
  const textAlign = layout?.customAlignment ? layout.textAlign : "center";

  return <>
    <div className="collection-intro" style={{ textAlign }}>
      <p>
        {config.homepage.collectionIntroLine1 || "Luxury is not about adding more."}
        <br />
        {config.homepage.collectionIntroLine2 || "It’s about preserving what truly matters."}
      </p>
    </div>
    <section id="products" className="heritage-collection" style={{ ...cmsSectionStyle(layout), textAlign }}>
      <div id="collection-title" className="collection-anchor"><SectionDivider title={config.homepage.collectionSectionTitle || "The Collection"} light /></div>
      <h2 className="sr-only">Explore Our Collection</h2>
      <CMSSectionFrame layout={centeredLayout(layout)}>
        <header>
          <span className="heritage-rule" />
          <p>{config.homepage.collectionSubtitle || "Each one distinct. Each one with a story older than the brand."}</p>
          <div className="collection-launch-callout">
            <p className="eyebrow">{config.promotions.collectionBannerEyebrow}</p>
            <p className="collection-access-line">{config.promotions.collectionBannerSubtitle}</p>
            <p className="collection-coupon-offer">{config.promotions.referralOfferText}</p>
          </div>
        </header>
      </CMSSectionFrame>
      <div className="heritage-product-grid">
        {products.map((product) => <article className="heritage-product" key={product.slug}>
          <div className="heritage-picture heritage-product-picture">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 760px) 88vw, 42vw"
            />
            <div className="heritage-image-title">
              <h3>{product.name}</h3>
            </div>
          </div>
          <div className="heritage-product-details">
            <p className="eyebrow">{product.eyebrow}</p>
            <span className="heritage-rule" />
            <div className="heritage-product-story">
              <p>{config.homepage.collectionProductStories?.[product.slug]}</p>
              <p>{product.description}</p>
            </div>
            <p className="heritage-sizes">{product.variants.map((variant) => `${variant.label} · ${formatPrice(variant.pricePaise)}`).join(" / ")}</p>
            <p className="heritage-intro-price">{config.promotions.introductoryPriceText}</p>
            <Link href={`/products/${product.slug}`} className="text-link">Buy now →</Link>
          </div>
        </article>)}
      </div>
    </section>
  </>;
}

type HeritageSection = Extract<HomepageSection, "craft" | "collection" | "philosophy" | "slowSweetness" | "founder" | "rituals" | "journal">;

export function HeritageSection({ section }: { section: HeritageSection }) {
  const { config } = useCMS();
  const craftLayout = config.sectionLayouts?.["homepage.craft"];
  const slowLayout = config.sectionLayouts?.["homepage.slowSweetness"];
  const founderLayout = config.sectionLayouts?.["homepage.founder"];
  const ritualsLayout = config.sectionLayouts?.["homepage.rituals"];
  const journalLayout = config.sectionLayouts?.["homepage.journal"];

  const copy = config.homepageEditorial ?? defaultHomepageEditorial;
  const journal = config.journal ?? defaultJournal;

  if (section === "philosophy") return <PhilosophySection />;
  return <div className="heritage">
    {section === "craft" && <section id="process" className="heritage-dark heritage-craft" style={cmsSectionStyle(craftLayout)}>
      <div className="heritage-panorama" style={panoramaSize(craftLayout)}>
        <Image src={config.homepage.craftImage} alt="An artisan preparing fine Desi Khand in a traditional iron kadai" fill sizes="100vw" />
        <div className="section-image-caption craft-caption">
          <h2 className="overlay-section-title">{config.homepage.craftTitle}</h2>
          <strong>{copy.craftCaption.split("\n").map((line, index) => <b key={index}>{line}</b>)}</strong>
        </div>
      </div>
      <div className="heritage-columns heritage-copy-only">
        <div style={{ textAlign: craftLayout?.customAlignment ? craftLayout.textAlign : "center" }}>
          <span className="heritage-rule" />
          <p className="heritage-lead">{config.homepage.craftLead}</p>
          <EditorialParagraphs body={copy.craftBody} />
        </div>
      </div>
      {copy.craftSteps.length > 0 && <div className="craft-steps">
        {copy.craftSteps.map(({ title, body }, index) => <article key={index}><h3>{title}</h3><p>{body}</p></article>)}
      </div>}
    </section>}
    {section === "collection" && <CollectionSection />}
    {section === "slowSweetness" && <section className="heritage-dark heritage-slow" style={{ ...cmsSectionStyle(slowLayout), textAlign: slowLayout?.customAlignment ? slowLayout.textAlign : "center" }}>
      <SectionDivider title={copy.slowTitle} light />
      <div><span className="heritage-rule" /><p>{copy.slowBody}</p></div>
      <div className="heritage-panorama" style={panoramaSize(slowLayout)}>
        <Image src={slowLayout?.image || "/images/slow-sweetness-ritual-v3.png"} alt={slowLayout?.imageAlt || "Brown Mishri beside a brass cup of morning chai"} fill sizes="100vw" />
        <div className="section-image-caption">
          <span>{copy.slowCaptionLabel}</span><strong style={{ whiteSpace: "pre-line" }}>{copy.slowCaption}</strong>
        </div>
      </div>
    </section>}
    {section === "founder" && <section className="heritage-founder" style={{ ...cmsSectionStyle(founderLayout), textAlign: founderLayout?.customAlignment ? founderLayout.textAlign : "center" }}>
      <SectionDivider title={copy.founderHeading} />
      <Image
        src={config.homepage.founderImage || "/images/foundertamanna.webp"}
        alt={`${config.homepage.founderName}, founder of Zucero`}
        width={founderLayout?.imageWidthPx || 380}
        height={founderLayout?.imageHeightPx || 480}
        sizes="(max-width: 640px) 70vw, 300px"
      />
      <blockquote>{config.homepage.founderQuote}</blockquote>
      <span className="heritage-rule" />
      <p>{config.homepage.founderStoryLead}</p>
      {config.homepage.founderStoryParagraphs.map((paragraph, index) => <p key={index} style={{ whiteSpace: "pre-line" }}>{paragraph}</p>)}
      {copy.founderLink && <Link className="text-link" href="/our-story">{copy.founderLink} →</Link>}
    </section>}
    {section === "rituals" && <section className="heritage-dark heritage-rituals">
      <SectionDivider title={copy.ritualsTitle} light />
      <CMSSectionFrame layout={centeredLayout(ritualsLayout)}>
        <h2 style={{ whiteSpace: "pre-line" }}>{copy.ritualsHeading}</h2>
        <div className="heritage-ritual-grid">{copy.rituals.map(({title, body, href, label}, index) => (
          <article key={index}><h3>{title}</h3><p>{body}</p>{href && label && <Link className="text-link" href={href}>{label} →</Link>}</article>
        ))}</div>
      </CMSSectionFrame>
    </section>}
    {section === "journal" && <section className="heritage-dark heritage-journal">
      <SectionDivider title={copy.journalHeading} light />
      <CMSSectionFrame layout={centeredLayout(journalLayout)}>
        <div className="heritage-journal-grid">{journal.articles.filter((article) => article.visible && article.featured).map((article) => (
          <Link href={`/journal#${article.slug}`} key={article.id}>
            {article.featuredImage || article.image ? (
              <div className="heritage-picture">
                <Image src={article.featuredImage || article.image} alt={article.imageAlt || article.title} fill sizes="(max-width: 760px) 88vw, 43vw" />
                <div className="section-image-caption"><span>{article.eyebrow}</span><strong>{article.title}</strong></div>
              </div>
            ) : <h3>{article.title}</h3>}
            <p>{article.description}</p>
            <span className="text-link">Read story →</span>
          </Link>
        ))}</div>
        <Link className="button" href="/journal">View all stories</Link>
      </CMSSectionFrame>
    </section>}
  </div>;
}
