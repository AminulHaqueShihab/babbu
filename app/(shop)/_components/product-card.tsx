"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const discountPercent = product.discountPercent ?? 0;
  const hasDiscount = discountPercent > 0;
  const discountedPrice = hasDiscount
    ? Math.round(product.price * (1 - discountPercent / 100))
    : product.price;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition-transform duration-200 hover:-translate-y-1">
      <div className="relative">
        <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
          {hasDiscount ? (
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
              {product.discountPercent}% OFF
            </span>
          ) : null}
          {product.badge ? (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
              {product.badge}
            </span>
          ) : null}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-3 top-3 z-10 rounded-full bg-background/80 text-foreground shadow-sm backdrop-blur hover:bg-background"
          aria-label="Add to wishlist"
        >
          <Heart className="h-4 w-4" />
        </Button>
        <div className="aspect-4/3 w-full overflow-hidden bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.description}</p>
        </div>

        {product.images?.length ? (
          <div className="flex items-center gap-2">
            {product.images.slice(0, 3).map((image, index) => (
              <img
                key={`${product.id}-thumb-${index}`}
                src={image}
                alt=""
                aria-hidden="true"
                className="h-10 w-10 rounded-xl border object-cover"
                loading="lazy"
              />
            ))}
            {product.images.length > 3 ? (
              <span className="text-xs text-muted-foreground">
                +{product.images.length - 3}
              </span>
            ) : null}
          </div>
        ) : null}

        {product.colors?.length ? (
          <div className="flex items-center gap-2">
            {product.colors.map((color, index) => (
              <span
                key={`${product.id}-color-${index}`}
                className="h-3 w-3 rounded-full border border-border"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-muted px-3 py-1">
            Ages {product.ageRange}
          </span>
          {product.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted px-3 py-1">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-foreground">
              ৳{discountedPrice.toLocaleString("en-BD")}
            </span>
            {hasDiscount ? (
              <span className="text-sm text-muted-foreground line-through">
                ৳{product.price.toLocaleString("en-BD")}
              </span>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-full">
              View
            </Button>
            <Button size="sm" className="rounded-full">
              Add to cart
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
