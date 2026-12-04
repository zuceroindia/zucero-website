import type { Metadata } from "next";
import { getLiveCMSConfig } from "@/lib/cms";

export async function storefrontMetadata(path: string, fallback: Metadata): Promise<Metadata> {
  const { pageMetadata } = await getLiveCMSConfig();
  const editable = pageMetadata?.[path];
  if (!editable) return fallback;
  const title = editable.title || undefined;
  const description = editable.description || undefined;
  const images = editable.image ? [editable.image] : undefined;
  return {
    ...fallback,
    title: title ?? fallback.title,
    description: description ?? fallback.description,
    openGraph: {
      ...fallback.openGraph,
      title: title ?? fallback.openGraph?.title,
      description: description ?? fallback.openGraph?.description,
      images: images ?? fallback.openGraph?.images,
    },
    twitter: {
      ...fallback.twitter,
      title: title ?? fallback.twitter?.title,
      description: description ?? fallback.twitter?.description,
      images: images ?? fallback.twitter?.images,
    },
  };
}
