import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";

type CategoryFilterProps = {
  options: { name: string; slug: string }[];
  value: string[];
  onChange: (next: string[]) => void;
};

export function CategoryFilter({ options, value, onChange }: CategoryFilterProps) {
  const toggleCategory = (slug: string) => {
    if (value.includes(slug)) {
      onChange(value.filter((item) => item !== slug));
      return;
    }
    onChange([...value, slug]);
  };

  return (
    <div className="space-y-3">
      {options.map((category, index) => (
        <motion.label
          key={category.slug}
          className="flex cursor-pointer items-center gap-3 text-sm"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
        >
          <Checkbox
            checked={value.includes(category.slug)}
            onCheckedChange={() => toggleCategory(category.slug)}
          />
          <span className="text-foreground/90">{category.name}</span>
        </motion.label>
      ))}
    </div>
  );
}
