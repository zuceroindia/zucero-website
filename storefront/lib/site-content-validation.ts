import { z } from "zod";
import { metadataPages } from "@/lib/site-content";
import type { CMSConfig } from "@/lib/cms";

const title = z.string().trim().min(1, "Enter a title.").max(150);
const body = z.string().max(30_000);
const slug = z.string().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens.");
const id = z.string().min(1).max(100);
const destination = z.string().trim().max(2000).refine((value) => {
  if (!value || /^[/#](?![/\\])[^\\\r\n]*$/.test(value)) return true;
  try {
    const url = new URL(value);
    return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Enter a valid link destination.");
const image = z.string().trim().max(2000).refine((value) =>
  !value || /^\/(?![/\\])[^\\\s]+$/.test(value) || /^https:\/\/[^\s\\]+$/.test(value), "Use a local image path or HTTPS image URL.");
const link = z.object({ label: title, href: destination }).refine((value) => value.href.length > 0, {
  message: "Enter the link destination.", path: ["href"],
});
const entry = z.object({ id, slug, title, body, description: z.string().max(1500), eyebrow: z.string().max(150), image,
  imageAlt: z.string().max(240), visible: z.boolean() });
const page = entry.extend({ showInHeader: z.boolean(), showInFooter: z.boolean() });
const article = entry.extend({ featured: z.boolean(), featuredImage: image });
const schema = z.object({
  pages: z.array(page).max(100).optional(),
  journal: z.object({ title, eyebrow: z.string().max(150), intro: z.string().max(3000), articles: z.array(article).max(100) }).optional(),
  metadata: z.record(z.string().refine((value) => metadataPages.some(([path]) => path === value)),
    z.object({ title: z.string().max(150), description: z.string().max(1500), image })).optional(),
  guideSections: z.array(z.array(z.object({ heading: z.string().max(150), content: body, links: z.array(link).max(25) })).max(40).optional()),
  promotionLinks: z.array(destination.optional()),
  headerLinks: z.array(link).max(35),
  heroLinks: z.array(link).max(25).optional(),
  spotlights: z.array(z.object({
    id, enabled: z.boolean(), productSlug: z.union([slug, z.literal("")]), eyebrow: z.string().max(150),
    title: z.string().max(150), body: z.string().max(3000), image, imageAlt: z.string().max(240),
    buttonLabel: z.string().max(150), href: destination,
  }).refine((item) => !item.enabled || item.productSlug || !!item.title.trim(), {
    message: "Give this spotlight a title or select a product.", path: ["title"],
  })).max(20).optional(),
  footer: z.array(z.object({ id, title, links: z.array(link).max(35) })).max(15).optional(),
  homepageEditorial: z.object({
    craftCaption: body, craftBody: body, slowTitle: body, slowBody: body, slowCaptionLabel: body, slowCaption: body,
    ritualsTitle: body, ritualsHeading: body, journalHeading: body, founderHeading: body, founderLink: body,
    craftSteps: z.array(z.object({ title, body })).max(30),
    rituals: z.array(z.object({ title, body, label: z.string().max(150), href: destination })).max(30),
  }).optional(),
});

export function siteContentIssue(config: CMSConfig): string | undefined {
  const values = schema.safeParse({ pages: config.editorialPages, journal: config.journal, headerLinks: config.header.navLinks,
    heroLinks: config.homepage.heroQuickLinks, footer: config.footerGroups, homepageEditorial: config.homepageEditorial,
    metadata: config.pageMetadata, spotlights: config.homepageSpotlights, guideSections: [config.guides?.desiKhand?.sections, config.guides?.sugarAlternatives?.sections],
    promotionLinks: [config.promotions.popupLink, config.homepage.whyZuceroButtonLink] });
  if (!values.success) {
    const issue = values.error.issues[0];
    return `${issue.path.map((part) => typeof part === "number" ? part + 1 : String(part)).join(" · ")}. ${issue.message}`;
  }
  for (const entries of [values.data.pages ?? [], values.data.journal?.articles ?? []]) {
    if (new Set(entries.map(({ slug }) => slug)).size !== entries.length) return "Page and article URLs must be unique within their list.";
    if (new Set(entries.map(({ id }) => id)).size !== entries.length) return "Duplicate content ID. Remove the duplicate and try again.";
  }
}
