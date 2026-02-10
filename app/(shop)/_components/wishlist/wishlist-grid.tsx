import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

type WishlistItem = {
  productId: string;
  product?: Product;
};

type WishlistGridProps = {
  items: WishlistItem[];
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
};

export function WishlistGrid({
  items,
  onRemove,
  onMoveToCart,
}: WishlistGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <motion.div
          key={item.productId}
          layout
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm"
        >
          {item.product ? (
            <>
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="h-48 w-full object-cover"
              />
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  <h3 className="text-base font-semibold">
                    {item.product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.product.description}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => onRemove(item.productId)}
                  >
                    Remove
                  </Button>
                  <Button
                    className="rounded-full"
                    onClick={() => onMoveToCart(item.product!)}
                  >
                    Move to cart
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
              <p>Unavailable product</p>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => onRemove(item.productId)}
              >
                Remove
              </Button>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
