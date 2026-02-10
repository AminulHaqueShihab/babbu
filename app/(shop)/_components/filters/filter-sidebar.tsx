import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { FilterState } from "./filter-utils";
import { CategoryFilter } from "./category-filter";
import { AgeRangeFilter } from "./age-range-filter";
import { ColorFilter } from "./color-filter";
import { PriceRangeFilter } from "./price-range-filter";
import { SortDropdown } from "./sort-dropdown";

type FilterSidebarProps = {
  filters: FilterState;
  categories: { name: string; slug: string }[];
  colors: string[];
  priceBounds: [number, number];
  onChange: (next: Partial<FilterState>) => void;
  onClearAll: () => void;
};

export function FilterSidebar({
  filters,
  categories,
  colors,
  priceBounds,
  onChange,
  onClearAll,
}: FilterSidebarProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Filters
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Narrow down by category, age, color, and price.
        </p>
      </div>

      <Accordion type="multiple" defaultValue={["category", "age", "color", "price", "sort"]}>
        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <CategoryFilter
              options={categories}
              value={filters.categories}
              onChange={(next) => onChange({ categories: next })}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="age">
          <AccordionTrigger>Age Range</AccordionTrigger>
          <AccordionContent>
            <AgeRangeFilter
              value={filters.ages}
              onChange={(next) => onChange({ ages: next })}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="color">
          <AccordionTrigger>Colors</AccordionTrigger>
          <AccordionContent>
            <ColorFilter
              options={colors}
              value={filters.colors}
              onChange={(next) => onChange({ colors: next })}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <PriceRangeFilter
              min={priceBounds[0]}
              max={priceBounds[1]}
              value={[
                filters.minPrice ?? priceBounds[0],
                filters.maxPrice ?? priceBounds[1],
              ]}
              onChange={(next) =>
                onChange({ minPrice: next[0], maxPrice: next[1] })
              }
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="sort">
          <AccordionTrigger>Sort</AccordionTrigger>
          <AccordionContent>
            <SortDropdown
              value={filters.sort ?? "newest"}
              onChange={(next) => onChange({ sort: next })}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button variant="outline" className="w-full rounded-full" onClick={onClearAll}>
        Clear All Filters
      </Button>
    </div>
  );
}
