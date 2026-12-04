import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EditorialParagraphs } from "@/components/editorial-paragraphs";
import { SiteFooter } from "@/components/site-footer";
import { StoreHeader } from "@/components/store-header";
import { getLiveCMSConfig } from "@/lib/cms";

type Props = { params: Promise<{ slug: string }> };

async function pageBySlug(slug: string) {
  return (await getLiveCMSConfig()).editorialPages?.find((page) => page.visible && page.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await pageBySlug((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/pages/${page.slug}` },
    openGraph: { title: page.title, description: page.description, images: page.image ? [page.image] : undefined },
  };
}

export default async function CustomPage({ params }: Props) {
  const page = await pageBySlug((await params).slug);
  if (!page) notFound();
  return <main className="store-page">
    <StoreHeader />
    <header className="content-hero">
      {page.eyebrow && <p className="eyebrow">{page.eyebrow}</p>}
      <h1>{page.title}</h1>
      {page.description && <p>{page.description}</p>}
    </header>
    <article className="content-shell journal-articles">
      {page.image && <Image src={page.image} alt={page.imageAlt || page.title} width={920} height={600} />}
      <EditorialParagraphs body={page.body} />
    </article>
    <SiteFooter />
  </main>;
}
