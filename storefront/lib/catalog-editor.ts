import { z } from "zod";
import { LEGACY_SKU_ALIASES, LEGACY_VARIANT_ALIASES, type Product } from "@/lib/catalog";

const slug = z.string().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and single hyphens.");
const mediaUrl = z.string().trim().max(2000).refine((value) => {
  if (/^\/(?![/\\])[^\\\s]+$/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Use a site-relative path or an HTTPS image URL.");

const photo = z.object({
  src: mediaUrl, label: z.string().trim().min(1).max(240),
  position: z.enum(["top", "center", "bottom"]).optional(),
});

const variantSchema = z.object({
  id: slug,
  label: z.string().trim().min(1).max(100),
  sku: z.string().trim().toUpperCase().regex(/^[A-Z0-9][A-Z0-9_-]{0,59}$/, "Use letters, numbers, hyphens, and underscores."),
  enabled: z.boolean().optional(),
  netWeightGrams: z.number().int().positive().max(30_000),
  packedWeightGrams: z.number().int().positive().max(30_000),
  pricePaise: z.number().int().positive().max(10_000_000).nullable(),
  hsn: z.string().trim().regex(/^\d{4}(?:\d{2}){0,2}$/, "Use a 4, 6, or 8 digit HSN code."),
  galleryPhotos: z.array(photo).max(30).optional(),
}).refine((variant) => variant.packedWeightGrams >= variant.netWeightGrams, {
  message: "Packed weight must be at least the net weight.", path: ["packedWeightGrams"],
});

const productSchema = z.object({
  slug,
  status: z.enum(["active", "hidden"]).optional(),
  name: z.string().trim().min(1).max(120),
  eyebrow: z.string().trim().max(200),
  description: z.string().trim().max(5000),
  ingredients: z.string().trim().max(3000),
  image: mediaUrl,
  galleryPhotos: z.array(photo).max(30).optional(),
  cartImage: z.union([mediaUrl, z.literal("")]).optional(),
  variants: z.array(variantSchema).min(1).max(30),
}).refine((product) => product.status === "hidden" || product.variants.some((variant) => variant.enabled !== false && variant.pricePaise !== null), {
  message: "Set a selling price on at least one option before showing the product.", path: ["variants"],
});

export function validateCatalog(input: unknown): { products: Product[] } | { error: string } {
  const parsed = z.array(productSchema).max(100).safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const [product, field, variant, detail] = issue.path;
    const location = typeof product === "number"
      ? [`Product ${product + 1}`, field === "variants" && typeof variant === "number" ? `option ${variant + 1}` : field, detail].filter(Boolean).join(" · ")
      : "Catalog";
    return { error: `${location}. ${issue.message}` };
  }

  const slugs = new Set<string>();
  const ids = new Set(Object.keys(LEGACY_VARIANT_ALIASES));
  const skus = new Set(Object.keys(LEGACY_SKU_ALIASES));
  const catalog: Product[] = [];
  for (const product of parsed.data) {
    if (slugs.has(product.slug)) return { error: `Product URL "${product.slug}" is already in use.` };
    slugs.add(product.slug);
    for (const variant of product.variants) {
      if (ids.has(variant.id)) return { error: `Option ID "${variant.id}" is already in use or reserved.` };
      if (skus.has(variant.sku)) return { error: `SKU "${variant.sku}" is already in use or reserved.` };
      ids.add(variant.id);
      skus.add(variant.sku);
    }
    catalog.push({
      ...product,
      cartImage: product.cartImage || undefined,
      variants: product.variants.map((variant) => ({
        ...variant,
        weightGrams: variant.packedWeightGrams,
        priceRupees: variant.pricePaise === null ? null : variant.pricePaise / 100,
      })),
    });
  }
  return { products: catalog };
}
