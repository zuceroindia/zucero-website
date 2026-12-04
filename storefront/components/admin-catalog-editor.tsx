"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { Product, ProductVariant } from "@/lib/catalog";
import styles from "./admin-catalog-editor.module.css";

type UploadImage = (file: File, onUploaded: (url: string) => void) => Promise<void>;

function newOption(hsn = "1701"): ProductVariant {
  const id = crypto.randomUUID();
  return {
    id: `option-${id}`, label: "New size", sku: `ZUC-${id.slice(0, 12).toUpperCase()}`,
    pricePaise: null, priceRupees: null, netWeightGrams: 250, packedWeightGrams: 350,
    weightGrams: 350, hsn, galleryPhotos: [],
  };
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className={styles.field}>{label}{children}</label>;
}

function ImageField({ label, value, onChange, uploadImage }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  uploadImage: UploadImage;
}) {
  return (
    <div className={styles.media}>
      {/^(?:\/(?!\/)|https:\/\/)/.test(value) && (
        <Image src={value} alt="" width={110} height={85} unoptimized />
      )}
      <Field label={label}><input value={value} onChange={(event) => onChange(event.target.value)} /></Field>
      <Field label={`Upload ${label.toLowerCase()}`}>
        <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          if (file) void uploadImage(file, onChange);
          event.currentTarget.value = "";
        }} />
      </Field>
    </div>
  );
}

export function AdminCatalogEditor({ products, savedProducts, selectedIndex, onSelect, onChange, uploadImage }: {
  products: Product[];
  savedProducts: Product[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onChange: (products: Product[]) => void;
  uploadImage: UploadImage;
}) {
  const index = Math.max(0, Math.min(selectedIndex, products.length - 1));
  const product = products[index];

  function addProduct() {
    onChange([...products, {
      slug: `new-product-${crypto.randomUUID().slice(0, 8)}`, name: "New product", status: "hidden",
      eyebrow: "", description: "", ingredients: "", image: "/images/zucerothegoodsugar-logo.webp",
      variants: [newOption()],
    }]);
    onSelect(products.length);
  }

  function updateProduct(patch: Partial<Product>) {
    onChange(products.map((entry, position) => position === index ? { ...entry, ...patch } : entry));
  }

  function updateOption(id: string, patch: Partial<ProductVariant>) {
    updateProduct({ variants: product.variants.map((option) => option.id === id ? { ...option, ...patch } : option) });
  }

  return (
    <section className={styles.panel} aria-label="Product catalog">
      <div className={styles.toolbar}>
        <Field label="Product">
          <select value={product ? index : ""} onChange={(event) => onSelect(Number(event.target.value))}>
            {!product && <option value="">No products</option>}
            {products.map((entry, position) => (
              <option key={entry.variants[0]?.id ?? position} value={position}>
                {entry.name} · {entry.status === "hidden" ? "Hidden" : "Visible"}
              </option>
            ))}
          </select>
        </Field>
        <button type="button" onClick={addProduct}>Add product</button>
      </div>
      {product && <>
        <h3>Product details</h3>
        <div className={styles.grid}>
          <Field label="Product name"><input value={product.name} onChange={(event) => updateProduct({ name: event.target.value })} /></Field>
          <Field label="Product URL slug">
            <input value={product.slug} readOnly={savedProducts.some((saved) => saved.slug === product.slug && saved.variants.some((option) => product.variants.some(({ id }) => id === option.id)))}
              onChange={(event) => updateProduct({ slug: event.target.value.toLowerCase() })} />
          </Field>
          <Field label="Short label"><input value={product.eyebrow} onChange={(event) => updateProduct({ eyebrow: event.target.value })} /></Field>
          <Field label="Storefront visibility">
            <select value={product.status ?? "active"} onChange={(event) => updateProduct({ status: event.target.value === "hidden" ? "hidden" : "active" })}>
              <option value="hidden">Hidden</option>
              <option value="active">Visible</option>
            </select>
          </Field>
          <Field label="Description"><textarea value={product.description} onChange={(event) => updateProduct({ description: event.target.value })} /></Field>
          <Field label="Ingredients"><textarea value={product.ingredients} onChange={(event) => updateProduct({ ingredients: event.target.value })} /></Field>
          <ImageField label="Main image" value={product.image} uploadImage={uploadImage} onChange={(image) => updateProduct({ image })} />
          <ImageField label="Cart image (optional)" value={product.cartImage ?? ""} uploadImage={uploadImage} onChange={(cartImage) => updateProduct({ cartImage })} />
        </div>
        <div className={styles.toolbar}>
          <h3>Sizes and options</h3>
          <button type="button" onClick={() => updateProduct({ variants: [...product.variants, newOption(product.variants[0]?.hsn)] })}>Add option</button>
        </div>
        <p>Options must be enabled and priced to appear on the storefront. Prices are before GST.</p>
        {product.variants.map((option) => (
          <details key={option.id} className={styles.option} open={product.variants.length === 1 || undefined}>
            <summary>{option.label || "Untitled option"} · {option.sku}</summary>
            <div className={styles.grid}>
              <Field label="Option label"><input value={option.label} onChange={(event) => updateOption(option.id, { label: event.target.value })} /></Field>
              <Field label="SKU"><input value={option.sku} onChange={(event) => updateOption(option.id, { sku: event.target.value })} /></Field>
              <Field label="Price (₹)">
                <input type="number" min="0.01" step="0.01" value={option.pricePaise === null ? "" : option.pricePaise / 100}
                  onChange={(event) => updateOption(option.id, { pricePaise: event.target.value === "" ? null : Math.round(event.target.valueAsNumber * 100) })} />
              </Field>
              <Field label="Option availability">
                <select value={option.enabled === false ? "disabled" : "enabled"} onChange={(event) => updateOption(option.id, { enabled: event.target.value === "enabled" })}>
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>
              </Field>
              <Field label="HSN code"><input inputMode="numeric" value={option.hsn} onChange={(event) => updateOption(option.id, { hsn: event.target.value })} /></Field>
              <Field label="Net weight (g)"><input type="number" min="1" value={option.netWeightGrams || ""} onChange={(event) => updateOption(option.id, { netWeightGrams: Number(event.target.value) })} /></Field>
              <Field label="Packed weight (g)"><input type="number" min="1" value={option.packedWeightGrams || ""} onChange={(event) => updateOption(option.id, { packedWeightGrams: Number(event.target.value) })} /></Field>
            </div>
            <div className={styles.toolbar}>
              <h4>Option gallery</h4>
              <button type="button" onClick={() => updateOption(option.id, { galleryPhotos: [...(option.galleryPhotos ?? []), { src: product.image, label: product.name }] })}>Add photo</button>
            </div>
            {(option.galleryPhotos ?? []).map((photo, position, photos) => (
              <div className={styles.photo} key={position}>
                <ImageField label={`Gallery image ${position + 1}`} value={photo.src} uploadImage={uploadImage} onChange={(src) => {
                  updateOption(option.id, { galleryPhotos: photos.map((entry, i) => i === position ? { ...entry, src } : entry) });
                }} />
                <Field label="Image description"><input value={photo.label} onChange={(event) => {
                  updateOption(option.id, { galleryPhotos: photos.map((entry, i) => i === position ? { ...entry, label: event.target.value } : entry) });
                }} /></Field>
                <div className={styles.actions}>
                  <button type="button" disabled={position === 0} onClick={() => {
                    const reordered = [...photos];
                    [reordered[position - 1], reordered[position]] = [photo, reordered[position - 1]];
                    updateOption(option.id, { galleryPhotos: reordered });
                  }}>Move up</button>
                  <button type="button" onClick={() => updateOption(option.id, { galleryPhotos: photos.filter((_, i) => i !== position) })}>Remove photo</button>
                </div>
              </div>
            ))}
            <button type="button" disabled={product.variants.length < 2} onClick={() => {
              if (window.confirm(`Remove the "${option.label}" option from this product?`)) {
                updateProduct({ variants: product.variants.filter(({ id }) => id !== option.id) });
              }
            }}>Remove option</button>
          </details>
        ))}
        <div className={styles.actions}>
          <button type="button" disabled={index === 0} onClick={() => {
            const reordered = [...products];
            [reordered[index - 1], reordered[index]] = [product, reordered[index - 1]];
            onChange(reordered);
            onSelect(index - 1);
          }}>Move product up</button>
          <button type="button" onClick={() => {
            if (window.confirm(`Remove "${product.name}" from the catalog? You can also hide it to keep its settings.`)) {
              onChange(products.filter((_, position) => position !== index));
              onSelect(Math.max(0, index - 1));
            }
          }}>Remove product</button>
        </div>
      </>}
    </section>
  );
}
