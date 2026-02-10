import type { Product } from "@/lib/types";

export type FilterState = {
  categories: string[];
  ages: string[];
  colors: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
};

export type AgeRangeOption = {
  label: string;
  value: string;
  min: number;
  max: number;
};

export const AGE_RANGES: AgeRangeOption[] = [
  { label: "0–2 years", value: "0-2", min: 0, max: 2 },
  { label: "3–5 years", value: "3-5", min: 3, max: 5 },
  { label: "6–8 years", value: "6-8", min: 6, max: 8 },
  { label: "9–12 years", value: "9-12", min: 9, max: 12 },
  { label: "13+ years", value: "13+", min: 13, max: Number.POSITIVE_INFINITY },
];

export const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Best Selling", value: "best_selling" },
];

export function parseListParam(value: string | null) {
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseNumberParam(value: string | null) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function getPriceBounds(products: Product[]) {
  if (!products.length) return [0, 1000] as const;
  const prices = products.map((product) => product.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return [min, max] as const;
}

export function normalizeColor(value: string) {
  return value.trim().toLowerCase();
}

export function getProductAgeRange(product: Product) {
  const numbers = product.ageRange.match(/\d+/g)?.map(Number) ?? [];
  const min = numbers[0] ?? 0;
  const max = numbers[1] ?? numbers[0] ?? min;
  return { min, max };
}

export function matchesAgeFilters(product: Product, ages: string[]) {
  if (!ages.length) return true;
  const productRange = getProductAgeRange(product);
  const selectedRanges = AGE_RANGES.filter((range) =>
    ages.includes(range.value),
  );
  return selectedRanges.some((range) => {
    const min = Math.max(productRange.min, range.min);
    const max = Math.min(productRange.max, range.max);
    return min <= max;
  });
}
