"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { findCatalogProductAndVariant, resolveVariantId } from "@/lib/catalog";
import { useCMS } from "@/components/cms-provider";

export type CartLine = {
  variantId: string;
  productSlug: string;
  productName: string;
  variantLabel: string;
  sku: string;
  image: string;
  pricePaise: number;
  priceRupees?: number;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotalPaise: number;
  subtotalRupees: number;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  update: (variantId: string, quantity: number) => void;
  remove: (variantId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { config } = useCMS();
  const [storedLines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("zucero-cart-prelaunch-v2") ?? "[]") as CartLine[];
        if (Array.isArray(saved)) {
          const entries = new Map<string, CartLine>();
          for (const line of saved) {
            if (typeof line?.variantId !== "string" || !Number.isInteger(line.quantity) || line.quantity < 1) continue;
            const variantId = resolveVariantId(line.variantId);
            const quantity = Math.min(10, (entries.get(variantId)?.quantity ?? 0) + line.quantity);
            entries.set(variantId, { ...line, variantId, quantity });
          }
          setLines([...entries.values()]);
        }
      } catch {
        localStorage.removeItem("zucero-cart-prelaunch-v2");
      }
      setReady(true);
    });
  }, []);

  const lines = useMemo(() => storedLines.flatMap((entry) => {
    const match = findCatalogProductAndVariant(entry.variantId, config.products);
    if (!match) return [];
    const { product, variant } = match;
    const pricePaise = variant.pricePaise;
    if (pricePaise === null) return [];
    return [{
      variantId: variant.id,
      productSlug: product.slug,
      productName: product.name,
      variantLabel: variant.label,
      sku: variant.sku,
      image: product.cartImage ?? product.image,
      pricePaise,
      priceRupees: variant.priceRupees ?? pricePaise / 100,
      quantity: entry.quantity,
    }];
  }), [config.products, storedLines]);

  useEffect(() => {
    if (ready) localStorage.setItem("zucero-cart-prelaunch-v2", JSON.stringify(storedLines));
  }, [storedLines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const subtotalPaise = lines.reduce((total, line) => total + line.pricePaise * line.quantity, 0);
    return {
      lines,
      count: lines.reduce((total, line) => total + line.quantity, 0),
      subtotalPaise,
      subtotalRupees: Number((subtotalPaise / 100).toFixed(2)),
      add: (incoming, quantity = 1) => setLines((current) => {
        const found = current.find((line) => line.variantId === incoming.variantId);
      return found
        ? current.map((line) => line.variantId === incoming.variantId ? { ...line, quantity: Math.min(10, line.quantity + quantity) } : line)
        : [...current, { ...incoming, quantity }];
    }),
    update: (variantId, quantity) => setLines((current) => quantity < 1 ? current.filter((line) => line.variantId !== variantId) : current.map((line) => line.variantId === variantId ? { ...line, quantity: Math.min(10, quantity) } : line)),
    remove: (variantId) => setLines((current) => current.filter((line) => line.variantId !== variantId)),
    clear: () => setLines([]),
  };
}, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
