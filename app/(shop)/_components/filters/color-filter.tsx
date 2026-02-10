import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { normalizeColor } from "./filter-utils";

const COLOR_SWATCHES: Record<string, string> = {
  red: "#ef4444",
  blue: "#3b82f6",
  yellow: "#facc15",
  green: "#22c55e",
  pink: "#f472b6",
  purple: "#a855f7",
  orange: "#f97316",
  teal: "#14b8a6",
  gray: "#94a3b8",
};

type ColorFilterProps = {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
};

export function ColorFilter({ options, value, onChange }: ColorFilterProps) {
  const toggleColor = (color: string) => {
    if (value.includes(color)) {
      onChange(value.filter((item) => item !== color));
      return;
    }
    onChange([...value, color]);
  };

  return (
    <div className="space-y-3">
      {options.map((color, index) => {
        const normalized = normalizeColor(color);
        const swatch = COLOR_SWATCHES[normalized] ?? normalized;
        return (
          <motion.label
            key={color}
            className="flex cursor-pointer items-center gap-3 text-sm"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
          >
            <Checkbox
              checked={value.includes(color)}
              onCheckedChange={() => toggleColor(color)}
            />
            <span
              className="h-4 w-4 rounded-full border border-border"
              style={{ backgroundColor: swatch }}
            />
            <span className="capitalize text-foreground/90">{color}</span>
          </motion.label>
        );
      })}
    </div>
  );
}
