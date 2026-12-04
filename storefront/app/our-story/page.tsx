import { storefrontMetadata } from "@/lib/cms-metadata";
import type { Metadata } from "next";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";

const title = "Our Story | Why Zucero Chose Traditional Indian Sweetness";
const description = "Discover why Zucero was created to bring greater transparency, provenance and traditional craft to Desi Khand, Mishri and everyday sugar choices.";

const defaultMetadata: Metadata = {
  title,
  description,
  keywords: ["Zucero story", "Desi Khand brand", "traditional Indian sweetness", "sugar alternatives", "health and wellness", "Khand", "Mishri"],
  alternates: { canonical: "/our-story" },
  openGraph: {
    type: "article",
    url: absoluteUrl("/our-story"),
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

import { DynamicOurStory } from "@/components/dynamic-our-story";

export function generateMetadata() {
  return storefrontMetadata("/our-story", defaultMetadata);
}

export default function OurStoryPage() {
  return <DynamicOurStory />;
}
