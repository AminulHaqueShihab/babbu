"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { WishlistGrid } from "@/app/(shop)/_components/wishlist/wishlist-grid";
import { Button } from "@/components/ui/button";
import { AUTH_TOKEN_KEY } from "@/lib/auth/constants";
import { featuredProducts } from "@/lib/constants";
import { useAppDispatch } from "@/lib/hooks";
import { useGetWishlistQuery, useRemoveWishlistMutation } from "@/lib/store/api";
import { addToCart } from "@/lib/store/cart-slice";

export default function WishlistPage() {
  const dispatch = useAppDispatch();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(window.localStorage.getItem(AUTH_TOKEN_KEY));
    }
  }, []);

  const { data, isLoading, isError } = useGetWishlistQuery(undefined, {
    skip: !token,
  });
  const [removeWishlist] = useRemoveWishlistMutation();

  const items = useMemo(() => {
    const list = data?.items ?? [];
    return list.map((entry) => ({
      ...entry,
      product:
        entry.product ??
        featuredProducts.find((product) => product.id === entry.productId),
    }));
  }, [data?.items]);

  if (!token) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold">Log in to view wishlist</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Your saved toys will appear here after you sign in.
        </p>
        <Button className="mt-6 rounded-full" asChild>
          <Link href="/login">Go to login</Link>
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="h-8 w-48 rounded-full bg-muted/40" />
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={`wishlist-skeleton-${index}`}
              className="h-64 rounded-3xl border bg-muted/40"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold">Wishlist unavailable</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          We couldn’t load your wishlist right now.
        </p>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold">No saved toys yet ⭐</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Tap the heart on a toy to save it for later.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Your Wishlist</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Saved toys ready for your next adventure.
        </p>
      </div>
      <WishlistGrid
        items={items}
        onRemove={(productId) => removeWishlist({ productId })}
        onMoveToCart={(product) =>
          dispatch(
            addToCart({
              product,
              quantity: 1,
              color: product.colors?.[0],
            }),
          )
        }
      />
    </div>
  );
}
