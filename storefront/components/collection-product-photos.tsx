"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { productPhotos, type Product } from "@/lib/catalog";

export function CollectionProductPhotos({ product }: { product: Product }) {
  const photos = productPhotos(product);
  const [active, setActive] = useState(0);
  const index = Math.min(active, photos.length - 1);
  const photo = photos[index];

  function move(direction: number) {
    setActive((current) => (Math.min(current, photos.length - 1) + direction + photos.length) % photos.length);
  }

  return <>
    <div className="heritage-picture heritage-product-picture">
      <Image src={photo.src} alt={photo.label || product.name} fill
        sizes="(max-width: 760px) 88vw, 42vw"
        style={{ objectPosition: photo.position ?? "center" }}
      />
      {photos.length > 1 && <div className="collection-photo-arrows">
        <button type="button" aria-label={`Previous photo of ${product.name}`} onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
        <button type="button" aria-label={`Next photo of ${product.name}`} onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
      </div>}
    </div>
    {photos.length > 1 && <div className="collection-photo-pages" role="group" aria-label={`Photos of ${product.name}`}>
      {photos.map((_, i) => (
        <button type="button" key={i} aria-label={`Show photo ${i + 1} of ${product.name}`}
          aria-pressed={i === index} onClick={() => setActive(i)} />
      ))}
    </div>}
  </>;
}
