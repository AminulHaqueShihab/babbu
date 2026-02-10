import { Badge } from "@/components/ui/badge";
import type { CartItem } from "@/lib/store/cart-slice";

type CheckoutCartPreviewProps = {
  items: CartItem[];
};

export function CheckoutCartPreview({ items }: CheckoutCartPreviewProps) {
  return (
    <div className="space-y-4" suppressHydrationWarning>
      {items.map((item) => {
        const price = item.discountPrice ?? item.price;
        return (
          <div
            key={`${item.productId}-${item.color ?? "default"}`}
            className="flex items-center gap-4 rounded-3xl border bg-card p-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-16 w-16 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">{item.name}</h3>
                <span className="text-sm font-semibold">
                  ৳{(price * item.quantity).toLocaleString("en-BD")}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>Qty {item.quantity}</span>
                {item.color ? (
                  <Badge variant="secondary" className="capitalize">
                    {item.color}
                  </Badge>
                ) : null}
                {item.stock <= 0 ? (
                  <Badge variant="outline" className="text-red-500">
                    Out of stock
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
