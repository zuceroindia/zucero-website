// Captured at checkout so later catalog edits cannot change paid orders.
export type OrderCatalogItems = Record<string, {
  hsn: string;
  packedWeightGrams: number;
}>;
