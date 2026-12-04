"use client";

import Link from "next/link";
import { useCMS } from "@/components/cms-provider";
import { ContentPage } from "@/components/content-page";
import { EditorialParagraphs } from "@/components/editorial-paragraphs";
import type { CMSGuides } from "@/lib/cms";

export function DynamicGuideContent({ guideKey }: { guideKey: keyof CMSGuides }) {
  const { config } = useCMS();
  const guide = config.guides[guideKey];

  return <ContentPage eyebrow={guide.eyebrow} title={guide.title} intro={guide.intro} layout={config.sectionLayouts?.[`guide.${guideKey}`]}>
    {guide.sections?.map((section, index) => (
      <section key={index}>
        {section.heading && <h2>{section.heading}</h2>}
        <EditorialParagraphs body={section.content} />
        {section.links.map(({ href, label }, linkIndex) => <p key={linkIndex}><Link href={href}>{label}</Link></p>)}
      </section>
    ))}
    {guide.faqs.length > 0 && <section>
      <h2>Frequently asked questions</h2>
      {guide.faqs.map((item, index) => <section key={index}><h3>{item.question}</h3><EditorialParagraphs body={item.answer} /></section>)}
    </section>}
    {guide.bottomNote && <p className="note">{guide.bottomNote}</p>}
  </ContentPage>;
}
