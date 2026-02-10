import Link from "next/link";
import { Button } from "@/components/ui/button";

type CartSummaryProps = {
  totalQuantity: number;
  totalPrice: number;
};

export function CartSummary({ totalQuantity, totalPrice }: CartSummaryProps) {
  return (
    <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>Items</span>
          <span>{totalQuantity}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>৳{totalPrice.toLocaleString("en-BD")}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t pt-4 text-base font-semibold">
        <span>Total</span>
        <span>৳{totalPrice.toLocaleString("en-BD")}</span>
      </div>
      <Button className="w-full rounded-full" asChild>
        <Link href="/checkout">Checkout</Link>
      </Button>
    </div>
  );
}
