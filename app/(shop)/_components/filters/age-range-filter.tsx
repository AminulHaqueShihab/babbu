import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { AGE_RANGES } from "./filter-utils";

type AgeRangeFilterProps = {
  value: string[];
  onChange: (next: string[]) => void;
};

export function AgeRangeFilter({ value, onChange }: AgeRangeFilterProps) {
  const toggleAge = (range: string) => {
    if (value.includes(range)) {
      onChange(value.filter((item) => item !== range));
      return;
    }
    onChange([...value, range]);
  };

  return (
    <div className="space-y-3">
      {AGE_RANGES.map((range, index) => (
        <motion.label
          key={range.value}
          className="flex cursor-pointer items-center gap-3 text-sm"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
        >
          <Checkbox
            checked={value.includes(range.value)}
            onCheckedChange={() => toggleAge(range.value)}
          />
          <span className="text-foreground/90">{range.label}</span>
        </motion.label>
      ))}
    </div>
  );
}
