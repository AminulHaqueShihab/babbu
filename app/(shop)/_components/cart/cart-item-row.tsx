import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "./quantity-selector";
import type { CartItem } from "@/lib/store/cart-slice";

type CartItemRowProps = {
  item: CartItem;
  onQuantityChange: (next: number) => void;
  onRemove: () => void;
};

export function CartItemRow({
  item,
  onQuantityChange,
  onRemove,
}: CartItemRowProps) {
  const price = item.discountPrice ?? item.price;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="flex flex-col gap-4 rounded-3xl border bg-card p-4 sm:flex-row sm:items-center"
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-24 w-24 rounded-2xl object-cover"
      />
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{item.name}</h3>
            {item.color ? (
              <Badge variant="secondary" className="mt-1 capitalize">
                {item.color}
              </Badge>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={onRemove}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <QuantitySelector
            value={item.quantity}
            min={1}
            max={item.stock}
            onChange={onQuantityChange}
          />
          <div className="text-right">
            <div className="text-sm text-muted-foreground">
              ৳{price.toLocaleString("en-BD")} each
            </div>
            <div className="text-lg font-semibold">
              ৳{(price * item.quantity).toLocaleString("en-BD")}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
