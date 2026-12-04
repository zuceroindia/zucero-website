import { storefrontMetadata } from "@/lib/cms-metadata";
import type { Metadata } from "next";
import { DynamicGuideContent } from "@/components/dynamic-guide-content";
import { getLiveCMSConfig } from "@/lib/cms";
import { absoluteUrl, DEFAULT_OG_IMAGE, safeJsonLd } from "@/lib/seo";

const title = "What Is Desi Khand? Shudh Khand, Organic Khand & Sugar Alternatives";
const description = "A clear guide to Desi Khand: what Khand is, how it differs from refined sugar, what Shudh Khand and organic Khand mean, and how to read purity claims.";
const url = absoluteUrl("/guides/desi-khand");

const defaultMetadata: Metadata = {
  title,
  description,
  keywords: ["Desi Khand", "what is Desi Khand", "Shudh Khand", "organic Khand", "Khand sugar", "Khand vs sugar", "chemical free sugar", "preservative free sugar", "natural sugar alternatives", "sugar alternatives"],
  alternates: { canonical: "/guides/desi-khand" },
  openGraph: {
    type: "article",
    url,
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

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${url}#article`,
  headline: title,
  description,
  image: [absoluteUrl("/images/khand-branded-jar.png")],
  datePublished: "2026-09-10",
  dateModified: "2026-09-10",
  inLanguage: "en-IN",
  author: { "@id": "https://www.thegoodsugar.in/#organization" },
  publisher: { "@id": "https://www.thegoodsugar.in/#organization" },
  mainEntityOfPage: url,
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides/desi-khand") },
    { "@type": "ListItem", position: 3, name: "Desi Khand Guide", item: url },
  ],
};

export function generateMetadata() {
  return storefrontMetadata("/guides/desi-khand", defaultMetadata);
}

export default async function DesiKhandGuidePage() {
  const guide = (await getLiveCMSConfig()).guides.desiKhand;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return <>
    <DynamicGuideContent guideKey="desiKhand" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ ...articleJsonLd, headline: guide.title, description: guide.intro }) }} />
    {guide.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
  </>;
}
