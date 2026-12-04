import { storefrontMetadata } from "@/lib/cms-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialParagraphs } from "@/components/editorial-paragraphs";
import { getLiveCMSConfig } from "@/lib/cms";
import { defaultJournal } from "@/lib/site-content";
import { StoreHeader } from "@/components/store-header";
import { SiteFooter } from "@/components/site-footer";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";

const title = "Journal | Desi Khand, Indian Sweetness & Everyday Rituals";
const description = "Read Zucero notes on Desi Khand, traditional Indian sweetness, sugar alternatives, craft, mindful consumption and everyday food rituals.";

const defaultMetadata: Metadata = {
  title,
  description,
  keywords: ["Desi Khand", "Khand sugar", "traditional Indian sugar", "sugar alternatives", "health and wellness", "Mishri", "Indian sweetness"],
  alternates: { canonical: "/journal" },
  openGraph: {
    type: "website",
    url: absoluteUrl("/journal"),
    title: `${title} | Zucero`,
    description,
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Zucero — The Good Sugar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Zucero`,
    description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export function generateMetadata() {
  return storefrontMetadata("/journal", defaultMetadata);
}

export default async function Journal() {
  const journal = (await getLiveCMSConfig()).journal ?? defaultJournal;
  return <main className="store-page">
    <StoreHeader />
    <header className="content-hero">
      <p className="eyebrow">{journal.eyebrow}</p>
      <h1 style={{ whiteSpace: "pre-line" }}>{journal.title}</h1>
      <p>{journal.intro}</p>
    </header>
    <div className="content-shell journal-articles">
      {journal.articles.filter((article) => article.visible).map((article) => (
        <article id={article.slug} key={article.id}>
          {article.image && <Image src={article.image} alt={article.imageAlt || article.title} width={920} height={600} />}
          {article.eyebrow && <p className="eyebrow">{article.eyebrow}</p>}
          <h2>{article.title}</h2>
          <EditorialParagraphs body={article.body} />
        </article>
      ))}
      <article>
        <p className="eyebrow">Guides</p><h2>Understand the sugar you choose</h2>
        <p>For clear answers to common search questions, read our <Link href="/guides/desi-khand">Desi Khand guide</Link> and our <Link href="/guides/sugar-alternatives">sugar alternatives, health and diabetes guide</Link>.</p>
      </article>
    </div>
    <SiteFooter />
  </main>;
}
