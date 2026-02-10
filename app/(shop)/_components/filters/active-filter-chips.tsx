import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AGE_RANGES, FilterState } from "./filter-utils";

type ActiveFilterChipsProps = {
  filters: FilterState;
  categories: { name: string; slug: string }[];
  onRemove: (type: keyof FilterState, value?: string) => void;
  onClearAll: () => void;
};

export function ActiveFilterChips({
  filters,
  categories,
  onRemove,
  onClearAll,
}: ActiveFilterChipsProps) {
  const chips: { key: string; label: string; type: keyof FilterState; value?: string }[] = [];

  filters.categories.forEach((slug) => {
    const name = categories.find((category) => category.slug === slug)?.name ?? slug;
    chips.push({ key: `category-${slug}`, label: name, type: "categories", value: slug });
  });

  filters.ages.forEach((age) => {
    const label = AGE_RANGES.find((range) => range.value === age)?.label ?? age;
    chips.push({ key: `age-${age}`, label, type: "ages", value: age });
  });

  filters.colors.forEach((color) => {
    chips.push({
      key: `color-${color}`,
      label: color.charAt(0).toUpperCase() + color.slice(1),
      type: "colors",
      value: color,
    });
  });

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const min = filters.minPrice ?? 0;
    const max = filters.maxPrice ?? 0;
    chips.push({
      key: "price-range",
      label: `৳${min.toLocaleString("en-BD")} - ৳${max.toLocaleString("en-BD")}`,
      type: "minPrice",
    });
  }

  if (filters.sort && filters.sort !== "newest") {
    chips.push({
      key: `sort-${filters.sort}`,
      label: `Sort: ${filters.sort.replace("_", " ")}`,
      type: "sort",
    });
  }

  if (!chips.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <AnimatePresence initial={false}>
        {chips.map((chip) => (
          <motion.div
            key={chip.key}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            <Badge variant="secondary" className="gap-2">
              {chip.label}
              <button
                type="button"
                className="rounded-full p-0.5 hover:bg-muted"
                onClick={() => onRemove(chip.type, chip.value)}
                aria-label={`Remove ${chip.label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          </motion.div>
        ))}
      </AnimatePresence>
      <button
        type="button"
        className="text-xs font-medium text-primary hover:underline"
        onClick={onClearAll}
      >
        Clear all
      </button>
    </div>
  );
}
