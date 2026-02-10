"use client";

import { AnimatePresence } from "framer-motion";
import { CartItemRow } from "@/app/(shop)/_components/cart/cart-item-row";
import { CartSummary } from "@/app/(shop)/_components/cart/cart-summary";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { removeFromCart, updateQuantity } from "@/lib/store/cart-slice";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const { items, totalPrice, totalQuantity } = useAppSelector(
    (state) => state.cart,
  );

  if (!items.length) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold">Your cart is empty 🧸</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Let’s find some toys you’ll love.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Your Cart</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {totalQuantity} items in your basket.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <CartItemRow
                key={`${item.productId}-${item.color ?? "default"}`}
                item={item}
                onQuantityChange={(next) =>
                  dispatch(
                    updateQuantity({
                      productId: item.productId,
                      color: item.color,
                      quantity: next,
                    }),
                  )
                }
                onRemove={() =>
                  dispatch(
                    removeFromCart({
                      productId: item.productId,
                      color: item.color,
                    }),
                  )
                }
              />
            ))}
          </AnimatePresence>
        </div>
        <CartSummary totalQuantity={totalQuantity} totalPrice={totalPrice} />
      </div>
    </div>
  );
}
