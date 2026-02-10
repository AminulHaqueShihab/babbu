import { Button } from "@/components/ui/button";

type OrderSummaryCardProps = {
  subtotal: number;
  deliveryFee: number;
  discount?: number;
  total: number;
  disabled?: boolean;
  isLoading?: boolean;
  onPlaceOrder: () => void;
};

export function OrderSummaryCard({
  subtotal,
  deliveryFee,
  discount = 0,
  total,
  disabled,
  isLoading,
  onPlaceOrder,
}: OrderSummaryCardProps) {
  return (
    <div className="space-y-4 rounded-3xl border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>৳{subtotal.toLocaleString("en-BD")}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Delivery fee</span>
          <span>৳{deliveryFee.toLocaleString("en-BD")}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Discount</span>
          <span>-৳{discount.toLocaleString("en-BD")}</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t pt-4 text-base font-semibold">
        <span>Total</span>
        <span>৳{total.toLocaleString("en-BD")}</span>
      </div>
      <Button
        className="w-full rounded-full"
        disabled={disabled || isLoading}
        onClick={onPlaceOrder}
      >
        {isLoading ? "Placing order..." : "Place order"}
      </Button>
    </div>
  );
}
