import { storefrontMetadata } from "@/lib/cms-metadata";
import type { Metadata } from "next";
import { DynamicGuideContent } from "@/components/dynamic-guide-content";
import { getLiveCMSConfig } from "@/lib/cms";
import { absoluteUrl, DEFAULT_OG_IMAGE, safeJsonLd } from "@/lib/seo";

const title = "Sugar Alternatives: Desi Khand, Mishri, Health & Diabetes Questions";
const description = "A practical guide to sugar alternatives, Desi Khand and Mishri, including health and wellness considerations, diabetes questions and how to compare labels responsibly.";
const url = absoluteUrl("/guides/sugar-alternatives");

const defaultMetadata: Metadata = {
  title,
  description,
  keywords: ["sugar alternatives", "natural sugar alternatives", "Desi Khand", "Khand sugar", "Mishri", "health and wellness", "diabetes sugar alternatives", "Desi Khand diabetes", "sugar and blood glucose", "preservative free sugar"],
  alternates: { canonical: "/guides/sugar-alternatives" },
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
  image: [absoluteUrl("/images/carousel-khand-matka-v2.png")],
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
    { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides/sugar-alternatives") },
    { "@type": "ListItem", position: 3, name: "Sugar Alternatives Guide", item: url },
  ],
};

export function generateMetadata() {
  return storefrontMetadata("/guides/sugar-alternatives", defaultMetadata);
}

export default async function SugarAlternativesGuidePage() {
  const guide = (await getLiveCMSConfig()).guides.sugarAlternatives;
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
    <DynamicGuideContent guideKey="sugarAlternatives" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd({ ...articleJsonLd, headline: guide.title, description: guide.intro }) }} />
    {guide.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
  </>;
}
