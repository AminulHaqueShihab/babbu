"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/app/(shop)/_components";
import { ActiveFilterChips } from "@/app/(shop)/_components/filters/active-filter-chips";
import { FilterSidebar } from "@/app/(shop)/_components/filters/filter-sidebar";
import { SortDropdown } from "@/app/(shop)/_components/filters/sort-dropdown";
import {
  FilterState,
  getPriceBounds,
  matchesAgeFilters,
  normalizeColor,
  parseListParam,
  parseNumberParam,
  SORT_OPTIONS,
} from "@/app/(shop)/_components/filters/filter-utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { categories } from "@/lib/data";
import { featuredProducts } from "@/lib/constants";
import type { Product } from "@/lib/types";

export function ShopClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryFilters = useMemo(
    () => ({
      category: searchParams.get("category") ?? "",
      age: searchParams.get("age") ?? "",
      color: searchParams.get("color") ?? "",
      minPrice: searchParams.get("minPrice") ?? "",
      maxPrice: searchParams.get("maxPrice") ?? "",
      sort: searchParams.get("sort") ?? "",
    }),
    [searchParams],
  );

  const { data, isError } = useMockProductsQuery(queryFilters);
  const isLoading = data === undefined;
  const allProducts = data ?? [];
  const boundsSource = data ?? featuredProducts;
  const priceBounds = useMemo(
    () => [...getPriceBounds(boundsSource)] as [number, number],
    [boundsSource],
  );

  const filters = useMemo<FilterState>(() => {
    const parsedCategories = parseListParam(searchParams.get("category"));
    const parsedAges = parseListParam(searchParams.get("age"));
    const parsedColors = parseListParam(searchParams.get("color")).map((color) =>
      normalizeColor(color),
    );
    const rawMin = parseNumberParam(searchParams.get("minPrice"));
    const rawMax = parseNumberParam(searchParams.get("maxPrice"));
    let minPrice =
      rawMin !== undefined
        ? Math.min(Math.max(rawMin, priceBounds[0]), priceBounds[1])
        : undefined;
    let maxPrice =
      rawMax !== undefined
        ? Math.min(Math.max(rawMax, priceBounds[0]), priceBounds[1])
        : undefined;
    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
      [minPrice, maxPrice] = [maxPrice, minPrice];
    }
    const sortValue = searchParams.get("sort") ?? "newest";
    const allowedSort = SORT_OPTIONS.some((option) => option.value === sortValue)
      ? sortValue
      : "newest";

    return {
      categories: parsedCategories,
      ages: parsedAges,
      colors: parsedColors,
      minPrice,
      maxPrice,
      sort: allowedSort,
    };
  }, [priceBounds, searchParams]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    boundsSource.forEach((product) => {
      product.colors?.forEach((color) => set.add(normalizeColor(color)));
    });
    return Array.from(set).sort();
  }, [boundsSource]);

  const updateFilters = (next: Partial<FilterState>) => {
    const params = new URLSearchParams(searchParams.toString());

    const setListParam = (key: string, value?: string[]) => {
      if (!value || value.length === 0) {
        params.delete(key);
        return;
      }
      params.set(key, value.join(","));
    };

    const setNumberParam = (key: string, value?: number) => {
      if (value === undefined || Number.isNaN(value)) {
        params.delete(key);
        return;
      }
      params.set(key, value.toString());
    };

    const setStringParam = (key: string, value?: string) => {
      if (!value || value === "newest") {
        params.delete(key);
        return;
      }
      params.set(key, value);
    };

    if ("categories" in next) setListParam("category", next.categories);
    if ("ages" in next) setListParam("age", next.ages);
    if ("colors" in next) setListParam("color", next.colors);
    if ("minPrice" in next) setNumberParam("minPrice", next.minPrice);
    if ("maxPrice" in next) setNumberParam("maxPrice", next.maxPrice);
    if ("sort" in next) setStringParam("sort", next.sort);

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const clearAllFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const handleRemoveFilter = (type: keyof FilterState, value?: string) => {
    if (type === "categories") {
      updateFilters({
        categories: filters.categories.filter((item) => item !== value),
      });
      return;
    }
    if (type === "ages") {
      updateFilters({ ages: filters.ages.filter((item) => item !== value) });
      return;
    }
    if (type === "colors") {
      updateFilters({ colors: filters.colors.filter((item) => item !== value) });
      return;
    }
    if (type === "minPrice" || type === "maxPrice") {
      updateFilters({ minPrice: undefined, maxPrice: undefined });
      return;
    }
    if (type === "sort") {
      updateFilters({ sort: "newest" });
    }
  };

  const filteredProducts = useMemo(() => {
    if (!allProducts.length) return [];

    let result = [...allProducts];

    if (filters.categories.length) {
      result = result.filter((product) =>
        filters.categories.includes(product.categorySlug),
      );
    }

    if (filters.ages.length) {
      result = result.filter((product) =>
        matchesAgeFilters(product, filters.ages),
      );
    }

    if (filters.colors.length) {
      result = result.filter((product) =>
        product.colors?.some((color) =>
          filters.colors.includes(normalizeColor(color)),
        ),
      );
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((product) => product.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((product) => product.price <= filters.maxPrice!);
    }

    if (filters.sort === "price_asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sort === "price_desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sort === "best_selling") {
      result.sort((a, b) => {
        const aScore = a.badge?.toLowerCase().includes("best") ? 1 : 0;
        const bScore = b.badge?.toLowerCase().includes("best") ? 1 : 0;
        return bScore - aScore;
      });
    }

    return result;
  }, [allProducts, filters]);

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

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <div className="hidden lg:block">
          <FilterSidebar
            filters={filters}
            categories={categories}
            colors={availableColors}
            priceBounds={priceBounds}
            onChange={updateFilters}
            onClearAll={clearAllFilters}
          />
        </div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">
              Showing {filteredProducts.length} of {boundsSource.length} products
            </span>
            <div className="flex items-center gap-2">
              <div className="hidden md:block">
                <SortDropdown
                  value={filters.sort ?? "newest"}
                  onChange={(sort) => updateFilters({ sort })}
                />
              </div>
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="rounded-full">
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-full max-w-sm">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <FilterSidebar
                      filters={filters}
                      categories={categories}
                      colors={availableColors}
                      priceBounds={priceBounds}
                      onChange={updateFilters}
                      onClearAll={clearAllFilters}
                    />
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>

          <ActiveFilterChips
            filters={{
              ...filters,
              minPrice:
                filters.minPrice !== undefined &&
                filters.minPrice > priceBounds[0]
                  ? filters.minPrice
                  : undefined,
              maxPrice:
                filters.maxPrice !== undefined &&
                filters.maxPrice < priceBounds[1]
                  ? filters.maxPrice
                  : undefined,
            }}
            categories={categories}
            onRemove={handleRemoveFilter}
            onClearAll={clearAllFilters}
          />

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
              No toys found 🧸 Try removing some filters!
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

function useMockProductsQuery(query: Record<string, string>) {
  const [data, setData] = useState<Product[] | undefined>(undefined);
  const [isError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const timer = window.setTimeout(() => {
      if (!isMounted) return;
      setData(featuredProducts);
    }, 300);

    return () => {
      isMounted = false;
      window.clearTimeout(timer);
    };
  }, [query]);

  return { data, isError };
}
