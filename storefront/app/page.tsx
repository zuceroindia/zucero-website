import { storefrontMetadata } from "@/lib/cms-metadata";
import type { Metadata } from "next";
import { HomepageContent } from "@/components/homepage-content";
import { absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";

const defaultMetadata: Metadata = {
  title: "Desi Khand & Traditional Sugar Alternatives",
  description: "Explore Zucero Desi Khand and Khand Mishri, traditional Indian sugarcane sweetness with transparent ingredients, thoughtful craft and a modern health-conscious approach.",
  keywords: ["Desi Khand", "Khand sugar", "Shudh Khand", "traditional Khand", "Khand Mishri", "sugar alternatives", "natural sugar alternatives", "health and wellness", "traditional Indian sugar"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    title: "Desi Khand & Traditional Sugar Alternatives | Zucero",
    description: "Traditional Indian sugarcane sweetness, thoughtfully made and explained honestly. Explore Desi Khand and Khand Mishri by Zucero.",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Zucero — The Good Sugar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desi Khand & Traditional Sugar Alternatives | Zucero",
    description: "Explore Zucero Desi Khand and traditional Indian sugar alternatives made from sugarcane.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export function generateMetadata() {
  return storefrontMetadata("/", defaultMetadata);
}

export default function Home() {
  return <HomepageContent />;
}
