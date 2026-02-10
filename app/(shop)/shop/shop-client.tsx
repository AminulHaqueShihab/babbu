"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/app/(shop)/_components";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data";
import { featuredProducts } from "@/lib/constants";
import type { Product } from "@/lib/types";

export function ShopClient() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categoryFromQuery = searchParams.get("category");
  const activeCategory = selectedCategory ?? categoryFromQuery ?? "all";

  const { data, isLoading, isError } = useMockProductsQuery();

  const filteredProducts = useMemo(() => {
    if (!data?.length) return [];
    if (activeCategory === "all") return data;
    return data.filter((product) => product.categorySlug === activeCategory);
  }, [data, activeCategory]);

  return (
    <section className="space-y-8">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">Shop</h1>
        <p className="text-muted-foreground">
          Browse playful collections, curated for every age and adventure.
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {["Playhouses", "Educational", "Baby", "Outdoor", "Gifts"].map(
            (label) => (
              <span key={label} className="rounded-full bg-muted px-3 py-1">
                {label}
              </span>
            ),
          )}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Filters
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Narrow down by category.
            </p>
          </div>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`w-full rounded-2xl border px-4 py-2 text-left text-sm transition ${
                activeCategory === "all"
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-foreground/80 hover:border-primary/40"
              }`}
            >
              All categories
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                className={`w-full rounded-2xl border px-4 py-2 text-left text-sm transition ${
                  activeCategory === category.slug
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-foreground/80 hover:border-primary/40"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            className="w-full rounded-full"
            onClick={() => setSelectedCategory("all")}
          >
            Clear filters
          </Button>
        </aside>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              Showing {filteredProducts.length} of {data?.length ?? 0} products
            </span>
            {activeCategory !== "all" ? (
              <span>
                Filter:{" "}
                {categories.find((c) => c.slug === activeCategory)?.name ??
                  activeCategory}
              </span>
            ) : null}
          </div>

          {isError ? (
            <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-6 text-sm text-destructive">
              We couldn’t load products right now. Please try again.
            </div>
          ) : null}

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={`skeleton-${index}`}
                  className="h-64 rounded-3xl border bg-muted/40"
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-3xl border bg-card p-10 text-center text-sm text-muted-foreground">
              No products found.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function useMockProductsQuery() {
  const [data, setData] = useState<Product[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [isError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const timer = window.setTimeout(() => {
      if (!isMounted) return;
      setData(featuredProducts);
      setIsLoading(false);
    }, 300);

    return () => {
      isMounted = false;
      window.clearTimeout(timer);
    };
  }, []);

  return { data, isLoading, isError };
}
