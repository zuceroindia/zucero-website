"use client";

import Image from "next/image";
import { GripVertical } from "lucide-react";
import { useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/catalog";
import styles from "./admin-catalog-editor.module.css";

type Upload = (file: File, done: (url: string) => void) => Promise<void>;

export function AdminProductPhotos({ photos, onChange, upload, productName, fallbackImage, label, description }: {
  photos: GalleryPhoto[];
  onChange: (photos: GalleryPhoto[]) => void;
  upload: Upload;
  productName: string;
  fallbackImage: string;
  label: string;
  description?: string;
}) {
  const dragged = useRef<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  function move(from: number, to: number) {
    if (from === to || to < 0 || to >= photos.length || from < 0 || from >= photos.length) return;
    const next = [...photos];
    const [photo] = next.splice(from, 1);
    next.splice(to, 0, photo);
    onChange(next);
    setAnnouncement(`Moved photo ${from + 1} to position ${to + 1}.`);
  }

  function addImages(files: File[]) {
    void uploadSeries(files);
  }

  async function uploadSeries(files: File[]) {
    const next = [...photos];
    const remaining = files.slice(0, 30 - photos.length);
    for (const file of remaining) {
      await upload(file, (src) => {
        next.push({ src, label: productName });
      });
    }
    if (next.length > photos.length) onChange(next);
  }

  function update(index: number, patch: Partial<GalleryPhoto>) {
    onChange(photos.map((photo, position) => position === index ? { ...photo, ...patch } : photo));
  }

  return <section className={styles.media} aria-label={label}>
    <h4>{label}</h4>
    {description && <p>{description}</p>}
    <p>Drag the handle to reorder, or use the Move buttons.</p>
    <span role="status" className="sr-only">{announcement}</span>
    <ol className={styles.photoList}>
      {photos.map((photo, index) => (
        <li key={index} className={styles.photo} data-photo-position={index + 1} data-drop-target={target === index}
          onDragOver={(event) => {
            if (dragged.current === null) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
            setTarget(index);
          }}
          onDrop={(event) => {
            if (dragged.current === null) return;
            event.preventDefault();
            move(dragged.current, index);
            dragged.current = null;
            setTarget(null);
          }}>
          <div className={styles.toolbar}>
            <span draggable className={styles.dragHandle} aria-hidden="true"
              onDragStart={(event) => {
                dragged.current = index;
                event.dataTransfer.setData("text/plain", String(index));
                event.dataTransfer.effectAllowed = "move";
              }}
              onDragEnd={() => { dragged.current = null; setTarget(null); }}><GripVertical size={18} /></span>
            <strong>Photo {index + 1}{index === 0 ? " · First" : ""}</strong>
          </div>
          {/^(?:\/(?!\/)|https:\/\/)/.test(photo.src) && (
            <Image src={photo.src} width={120} height={85} alt={photo.label} unoptimized />
          )}
          <label className={styles.field}>Photo {index + 1} URL
            <input value={photo.src} onChange={(event) => update(index, { src: event.target.value })} />
          </label>
          <label className={styles.field}>Photo {index + 1} description
            <input value={photo.label} onChange={(event) => update(index, { label: event.target.value })} />
          </label>
          <label className={styles.field}>Photo {index + 1} alignment
            <select aria-label={`Photo ${index + 1} alignment`} value={photo.position ?? "center"} onChange={(event) => update(index, {
              position: event.target.value === "top" ? "top" : event.target.value === "bottom" ? "bottom" : "center",
            })}>
              <option value="top">Top</option><option value="center">Center</option><option value="bottom">Bottom</option>
            </select>
          </label>
          <div className={styles.actions}>
            <button type="button" aria-label={`Move photo ${index + 1} up`} disabled={index === 0} onClick={() => move(index, index - 1)}>Move up</button>
            <button type="button" aria-label={`Move photo ${index + 1} down`} disabled={index === photos.length - 1} onClick={() => move(index, index + 1)}>Move down</button>
            <button type="button" aria-label={`Remove photo ${index + 1}`} onClick={() => onChange(photos.filter((_, position) => position !== index))}>Remove</button>
          </div>
        </li>
      ))}
    </ol>
    <div className={styles.actions}>
      <button type="button" disabled={photos.length >= 30} onClick={() => onChange([...photos, { src: fallbackImage, label: productName }])}>Add photo by URL</button>
      <label className={styles.field}>Upload photos
        <input type="file" multiple disabled={photos.length >= 30} accept="image/png,image/jpeg,image/webp,image/avif" onChange={(event) => {
          addImages(Array.from(event.currentTarget.files ?? []));
          event.currentTarget.value = "";
        }} />
      </label>
    </div>
  </section>;
}
