import { Suspense } from "react";
import { ShopClient } from "@/app/(shop)/shop/shop-client";

export default function ShopPage() {
  return (
    <div className="mx-auto w-full px-12 py-6">
      <Suspense
        fallback={
          <section className="space-y-8">
            <div className="h-24 rounded-3xl border bg-muted/40" />
            <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
              <div className="h-72 rounded-3xl border bg-muted/40" />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={`fallback-${index}`}
                    className="h-64 rounded-3xl border bg-muted/40"
                  />
                ))}
              </div>
            </div>
          </section>
        }
      >
        <ShopClient />
      </Suspense>
    </div>
  );
}
