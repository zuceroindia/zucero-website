import type { MetadataRoute } from "next";
import { getLiveCMSConfig } from "@/lib/cms";

const siteUrl = "https://www.thegoodsugar.in";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, editorialPages } = await getLiveCMSConfig();
  const staticRoutes = [
    "",
    "/products",
    "/guides/desi-khand",
    "/guides/sugar-alternatives",
    "/our-story",
    "/journal",
    "/contact",
    "/shipping",
    "/returns",
    "/refunds",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" || path === "/products" || path.startsWith("/guides/") ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/products" ? 0.9 : path.startsWith("/guides/") ? 0.85 : 0.6,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/products/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const pages = (editorialPages ?? []).filter((page) => page.visible).map(({ slug }) => ({
    url: `${siteUrl}/pages/${slug}`,
  }));
  return [...staticEntries, ...productEntries, ...pages];
}
