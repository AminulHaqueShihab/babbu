import { useEffect, useState } from "react";

type PriceRangeFilterProps = {
  min: number;
  max: number;
  value: [number, number];
  onChange: (next: [number, number]) => void;
};

export function PriceRangeFilter({
  min,
  max,
  value,
  onChange,
}: PriceRangeFilterProps) {
  const [minInput, setMinInput] = useState(value[0].toString());
  const [maxInput, setMaxInput] = useState(value[1].toString());

  useEffect(() => {
    setMinInput(value[0].toString());
    setMaxInput(value[1].toString());
  }, [value]);

  const commit = (nextMinRaw: string, nextMaxRaw: string) => {
    const parsedMin = Number(nextMinRaw);
    const parsedMax = Number(nextMaxRaw);
    const nextMin = Number.isFinite(parsedMin) ? parsedMin : min;
    const nextMax = Number.isFinite(parsedMax) ? parsedMax : max;
    onChange([nextMin, nextMax]);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="space-y-2 text-xs font-medium text-muted-foreground">
        Min price
        <input
          type="number"
          min={min}
          max={max}
          value={minInput}
          onChange={(event) => {
            setMinInput(event.target.value);
          }}
          onBlur={() => commit(minInput, maxInput)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              commit(minInput, maxInput);
            }
          }}
          className="h-10 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="space-y-2 text-xs font-medium text-muted-foreground">
        Max price
        <input
          type="number"
          min={min}
          max={max}
          value={maxInput}
          onChange={(event) => {
            setMaxInput(event.target.value);
          }}
          onBlur={() => commit(minInput, maxInput)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              commit(minInput, maxInput);
            }
          }}
          className="h-10 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
    </div>
  );
}
