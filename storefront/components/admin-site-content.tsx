"use client";

import { useId, useState, type ReactNode } from "react";
import type { CMSConfig } from "@/lib/cms";
import {
  defaultFooterGroups, defaultHomepageEditorial, defaultJournal, homepageSections, metadataPages, orderedHomepageSections,
  type EditorialPage, type HomepageSpotlight, type JournalArticle, type SiteLink,
} from "@/lib/site-content";
import styles from "./admin-catalog-editor.module.css";

type Upload = (file: File, done: (url: string) => void) => Promise<void>;

export function TextField({ label, value, onChange, multiline = false }: {
  label: string; value: string; onChange: (value: string) => void; multiline?: boolean;
}) {
  const id = useId();
  return <div className={styles.field}>
    <label htmlFor={id}>{label}</label>
    {multiline ? <textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} />
      : <input id={id} value={value} onChange={(event) => onChange(event.target.value)} />}
  </div>;
}

export function OrderedFields<T>({ label, items, onChange, create, row, itemKey, summary }: {
  label: string;
  items: T[];
  onChange: (items: T[]) => void;
  create: () => T;
  row: (item: T, update: (item: T) => void) => ReactNode;
  itemKey?: (item: T, index: number) => string;
  summary?: (item: T) => string;
}) {
  function move(index: number, direction: -1 | 1) {
    const next = [...items];
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    onChange(next);
  }
  return <div className={styles.media}>
    {items.map((item, index) => {
      const fields = row(item, (value) => onChange(items.map((entry, i) => i === index ? value : entry)));
      const actions = <div className={styles.actions}>
        <button type="button" aria-label={`Move ${label} ${index + 1} up`} disabled={index === 0} onClick={() => move(index, -1)}>Move up</button>
        <button type="button" aria-label={`Move ${label} ${index + 1} down`} disabled={index === items.length - 1} onClick={() => move(index, 1)}>Move down</button>
        <button type="button" aria-label={`Remove ${label} ${index + 1}`} onClick={() => {
          if (window.confirm(`Remove this ${label}?`)) onChange(items.filter((_, i) => i !== index));
        }}>Remove</button>
      </div>;
      return summary
        ? <details className={styles.option} key={itemKey?.(item, index) ?? index}>
          <summary>{summary(item)}</summary><div className={styles.grid}>{fields}</div>{actions}
        </details>
        : <div className={styles.photo} key={itemKey?.(item, index) ?? index}>{fields}{actions}</div>;
    })}
    <button type="button" onClick={() => onChange([...items, create()])}>Add {label}</button>
  </div>;
}

export function LinkFields({ links, onChange, label = "link" }: {
  links: SiteLink[]; onChange: (links: SiteLink[]) => void; label?: string;
}) {
  return <OrderedFields label={label} items={links} onChange={onChange} create={() => ({ label: "", href: "" })}
    row={(item, update) => <div className={styles.grid}>
      <TextField label="Link label" value={item.label} onChange={(label) => update({ ...item, label })} />
      <TextField label="Link destination" value={item.href} onChange={(href) => update({ ...item, href })} />
    </div>} />;
}

function ImageUpload({ label, value, onChange, upload }: {
  label: string; value: string; onChange: (value: string) => void; upload: Upload;
}) {
  return <div className={styles.media}>
    <TextField label={label} value={value} onChange={onChange} />
    <label className={styles.field}>Upload {label.toLowerCase()}
      <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={(event) => {
        const file = event.currentTarget.files?.[0];
        if (file) void upload(file, onChange);
        event.currentTarget.value = "";
      }} />
    </label>
  </div>;
}

function entry(label: string): EditorialPage {
  const id = crypto.randomUUID();
  return { id, slug: `${label}-${id.slice(0, 8)}`, title: `New ${label}`, eyebrow: "", description: "", body: "",
    image: "", imageAlt: "", visible: false, showInHeader: false, showInFooter: false };
}

function EntryFields<T extends Omit<EditorialPage, "showInHeader" | "showInFooter">>({ item, update, upload, route }: {
  item: T; update: (item: T) => void; upload: Upload; route: string;
}) {
  return <>
    <TextField label="Title" value={item.title} onChange={(title) => update({ ...item, title })} />
    <TextField label="URL slug" value={item.slug} onChange={(slug) => update({ ...item, slug })} />
    <label className={styles.field}>Visibility
      <select value={item.visible ? "visible" : "hidden"} onChange={(event) => update({ ...item, visible: event.target.value === "visible" })}>
        <option value="hidden">Hidden</option><option value="visible">Visible</option>
      </select>
    </label>
    <TextField label="Short label" value={item.eyebrow} onChange={(eyebrow) => update({ ...item, eyebrow })} />
    <TextField label="Summary" value={item.description} onChange={(description) => update({ ...item, description })} multiline />
    <TextField label="Body" value={item.body} onChange={(body) => update({ ...item, body })} multiline />
    <ImageUpload label="Image URL" value={item.image} onChange={(image) => update({ ...item, image })} upload={upload} />
    <TextField label="Image description" value={item.imageAlt} onChange={(imageAlt) => update({ ...item, imageAlt })} />
    <p>Published at <code>{route}{item.slug}</code></p>
  </>;
}

type EditorProps = { config: CMSConfig; onChange: (config: CMSConfig) => void };

function MetadataEditor({ config, onChange, upload }: EditorProps & { upload: Upload }) {
  const [path, setPath] = useState<string>("/");
  const options = config.pageMetadata ?? {};
  const value = options[path] ?? { title: "", description: "", image: "" };

  return <>
    <h3>Search and social sharing</h3>
    <label className={styles.field}>Page
      <select value={path} onChange={(event) => setPath(event.target.value)}>
        {metadataPages.map(([href, label]) => <option key={href} value={href}>{label}</option>)}
      </select>
    </label>
    <TextField label="Search title" value={value.title}
      onChange={(title) => onChange({ ...config, pageMetadata: { ...options, [path]: { ...value, title } } })} />
    <TextField label="Search description" value={value.description} multiline
      onChange={(description) => onChange({ ...config, pageMetadata: { ...options, [path]: { ...value, description } } })} />
    <ImageUpload label="Share image URL" value={value.image} upload={upload}
      onChange={(image) => onChange({ ...config, pageMetadata: { ...options, [path]: { ...value, image } } })} />
    <p>Leave a field empty to use the page’s default.</p>
  </>;
}

export function PageAndJournalEditor({ config, onChange, upload }: EditorProps & { upload: Upload }) {
  const journal = config.journal ?? defaultJournal;
  return <div className={styles.panel}>
    <h3>Custom pages</h3>
    <p>Hidden pages stay in the editor. Visible pages have their own address and appear in the sitemap.</p>
    <OrderedFields label="page" items={config.editorialPages ?? []} onChange={(editorialPages) => onChange({ ...config, editorialPages })}
      create={() => entry("page")} itemKey={(item) => item.id} summary={(item) => item.title} row={(item, update) => <>
        <EntryFields item={item} update={update} upload={upload} route="/pages/" />
        <label><input type="checkbox" checked={item.showInHeader} onChange={(event) => update({ ...item, showInHeader: event.target.checked })} /> Add to header</label>
        <label><input type="checkbox" checked={item.showInFooter} onChange={(event) => update({ ...item, showInFooter: event.target.checked })} /> Add to footer</label>
      </>} />
    <h3>Journal</h3>
    <TextField label="Journal heading" value={journal.title} onChange={(title) => onChange({ ...config, journal: { ...journal, title } })} multiline />
    <TextField label="Journal label" value={journal.eyebrow} onChange={(eyebrow) => onChange({ ...config, journal: { ...journal, eyebrow } })} />
    <TextField label="Journal introduction" value={journal.intro} onChange={(intro) => onChange({ ...config, journal: { ...journal, intro } })} multiline />
    <OrderedFields<JournalArticle> label="article" items={journal.articles} onChange={(articles) => onChange({ ...config, journal: { ...journal, articles } })}
      create={() => {
        const { id, slug, title, eyebrow, description, body, image, imageAlt, visible } = entry("article");
        return { id, slug, title, eyebrow, description, body, image, imageAlt, visible, featured: false, featuredImage: "" };
      }}
      itemKey={(item) => item.id} summary={(item) => item.title} row={(item, update) => <>
        <EntryFields item={item} update={update} upload={upload} route="/journal#" />
        <label><input type="checkbox" checked={item.featured} onChange={(event) => update({ ...item, featured: event.target.checked })} /> Feature on homepage</label>
        <ImageUpload label="Homepage image URL" value={item.featuredImage} onChange={(featuredImage) => update({ ...item, featuredImage })} upload={upload} />
      </>} />
    <MetadataEditor config={config} onChange={onChange} upload={upload} />
  </div>;
}

export function HomepageOrderEditor({ config, onChange }: EditorProps) {
  const sections = orderedHomepageSections(config.homepageSections);
  function move(index: number, direction: 1 | -1) {
    const next = [...sections];
    [next[index], next[index + direction]] = [next[index + direction], next[index]];
    onChange({ ...config, homepageSections: next });
  }
  return <div className={styles.panel}>
    <h3>Homepage section order</h3>
    {sections.map(({ id, enabled }, index) => {
      const label = homepageSections.find(([key]) => key === id)?.[1] ?? id;
      return <div key={id} className={styles.toolbar}>
        <label><input type="checkbox" checked={enabled} aria-label={`Show ${label}`} onChange={(event) => {
          onChange({ ...config, homepageSections: sections.map((row) => row.id === id ? { ...row, enabled: event.target.checked } : row) });
        }} /> {label}</label>
        <button type="button" disabled={index === 0} aria-label={`Move ${label} up`} onClick={() => move(index, -1)}>Move up</button>
        <button type="button" disabled={index === sections.length - 1} aria-label={`Move ${label} down`} onClick={() => move(index, 1)}>Move down</button>
      </div>;
    })}
  </div>;
}

export function HomepageEditorialFields({ config, onChange, section }: EditorProps & {
  section: "craft" | "slowSweetness" | "rituals" | "journal" | "founder";
}) {
  const value = config.homepageEditorial ?? defaultHomepageEditorial;
  function field(key: Exclude<keyof typeof value, "craftSteps" | "rituals">, label: string, multiline = false) {
    return <TextField label={label} value={value[key]} multiline={multiline} onChange={(next) => {
      onChange({ ...config, homepageEditorial: { ...value, [key]: next } });
    }} />;
  }
  return <div className={styles.panel}>
    {section === "craft" && <>
      {field("craftCaption", "Image caption", true)}{field("craftBody", "Craft paragraphs", true)}
      <OrderedFields label="craft step" items={value.craftSteps} create={() => ({ title: "", body: "" })}
        onChange={(craftSteps) => onChange({ ...config, homepageEditorial: { ...value, craftSteps } })}
        row={(item, update) => <>
          <TextField label="Step title" value={item.title} onChange={(title) => update({ ...item, title })} />
          <TextField label="Step text" value={item.body} onChange={(body) => update({ ...item, body })} multiline />
        </>} />
    </>}
    {section === "slowSweetness" && <>
      {field("slowTitle", "Section title")}{field("slowBody", "Section text", true)}
      {field("slowCaptionLabel", "Image label")}{field("slowCaption", "Image caption", true)}
    </>}
    {section === "rituals" && <>
      {field("ritualsTitle", "Section title")}{field("ritualsHeading", "Section heading", true)}
      <OrderedFields label="ritual" items={value.rituals} create={() => ({ title: "", body: "", label: "", href: "" })}
        onChange={(rituals) => onChange({ ...config, homepageEditorial: { ...value, rituals } })}
        row={(item, update) => <>
          <TextField label="Ritual title" value={item.title} onChange={(title) => update({ ...item, title })} />
          <TextField label="Ritual text" value={item.body} onChange={(body) => update({ ...item, body })} multiline />
          <TextField label="Button label" value={item.label} onChange={(label) => update({ ...item, label })} />
          <TextField label="Button destination" value={item.href} onChange={(href) => update({ ...item, href })} />
        </>} />
    </>}
    {section === "journal" && <>
      {field("journalHeading", "Section title")}
      <p>Choose featured articles in Pages &amp; Journal.</p>
    </>}
    {section === "founder" && <>{field("founderHeading", "Section title")}{field("founderLink", "Story link label")}</>}
  </div>;
}

export function NavigationEditor({ config, onChange }: EditorProps) {
  return <div className={styles.panel}>
    <h3>Header navigation</h3>
    <LinkFields links={config.header.navLinks} onChange={(navLinks) => onChange({ ...config, header: { ...config.header, navLinks } })} />
    <h3>Footer navigation</h3>
    <OrderedFields label="footer group" items={config.footerGroups ?? defaultFooterGroups} onChange={(footerGroups) => onChange({ ...config, footerGroups })}
      create={() => ({ id: crypto.randomUUID(), title: "New group", links: [] })} itemKey={(group) => group.id}
      summary={(group) => group.title} row={(group, update) => <>
        <TextField label="Group name" value={group.title} onChange={(title) => update({ ...group, title })} />
        <LinkFields links={group.links} onChange={(links) => update({ ...group, links })} />
      </>} />
  </div>;
}


export function SpotlightEditor({ config, onChange, upload }: EditorProps & { upload: Upload }) {
  return <div className={styles.panel}>
    <h3>Product and offer spotlights</h3>
    <p>Choose a product to use its name, description, first photo and link automatically. Leave the product blank to create an offer or announcement.</p>
    <OrderedFields<HomepageSpotlight> label="spotlight" items={config.homepageSpotlights ?? []}
      onChange={(homepageSpotlights) => onChange({ ...config, homepageSpotlights })}
      create={() => ({ id: crypto.randomUUID(), enabled: false, productSlug: "", eyebrow: "", title: "", body: "", image: "", imageAlt: "", buttonLabel: "", href: "" })}
      itemKey={(item) => item.id}
      summary={(item) => item.title || config.products.find(({ slug }) => slug === item.productSlug)?.name || "New spotlight"}
      row={(item, update) => <>
        <label className={styles.field}>Featured product
          <select aria-label="Featured product" value={item.productSlug} onChange={(event) => update({ ...item, productSlug: event.target.value })}>
            <option value="">Offer or announcement</option>
            {config.products.map((product) => <option key={product.slug} value={product.slug}>{product.name}</option>)}
          </select>
        </label>
        <label><input type="checkbox" checked={item.enabled} onChange={(event) => update({ ...item, enabled: event.target.checked })} /> Show on homepage</label>
        <TextField label="Spotlight title" value={item.title} onChange={(title) => update({ ...item, title })} />
        <TextField label="Spotlight label" value={item.eyebrow} onChange={(eyebrow) => update({ ...item, eyebrow })} />
        <TextField label="Spotlight text" value={item.body} onChange={(body) => update({ ...item, body })} multiline />
        <ImageUpload label="Spotlight image URL" value={item.image} onChange={(image) => update({ ...item, image })} upload={upload} />
        <TextField label="Image description" value={item.imageAlt} onChange={(imageAlt) => update({ ...item, imageAlt })} />
        <TextField label="Button label" value={item.buttonLabel} onChange={(buttonLabel) => update({ ...item, buttonLabel })} />
        <TextField label="Button destination" value={item.href} onChange={(href) => update({ ...item, href })} />
      </>} />
  </div>;
}
