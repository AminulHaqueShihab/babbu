"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { ProductCard } from "@/app/(shop)/_components";
import { WishlistButton } from "@/app/(shop)/_components/wishlist/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { featuredProducts } from "@/lib/constants";
import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/lib/store/cart-slice";
import type { Product } from "@/lib/types";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const product = useMemo(
    () => featuredProducts.find((item) => item.id === params?.id),
    [params?.id],
  );

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-16">
        <div className="rounded-3xl border bg-card p-10 text-center">
          <h1 className="text-2xl font-semibold">Toy not found 😢</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            We couldn’t find that product. Back to shop to keep exploring.
          </p>
        </div>
      </div>
    );
  }

  return <ProductDetailsView product={product} />;
}

function ProductDetailsView({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const images = product.images?.length ? product.images : [product.imageUrl];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    setActiveImage(images[0]);
  }, [images]);

  const hasDiscountPrice =
    typeof product.discountPrice === "number" &&
    product.discountPrice < product.price;
  const discountPercent = product.discountPercent ?? 0;
  const hasDiscount = hasDiscountPrice || discountPercent > 0;
  const discountedPrice = hasDiscountPrice
    ? product.discountPrice!
    : discountPercent > 0
      ? Math.round(product.price * (1 - discountPercent / 100))
      : product.price;
  const stock = product.stock ?? 0;
  const isOutOfStock = stock <= 0;
  const maxQty = Math.max(stock, 1);

  const relatedProducts = useMemo(() => {
    const categoryKey = product.categorySlug ?? product.category;
    return featuredProducts
      .filter(
        (item) =>
          (item.categorySlug ?? item.category) === categoryKey &&
          item.id !== product.id,
      )
      .slice(0, 4);
  }, [product.category, product.categorySlug, product.id]);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    dispatch(
      addToCart({
        product,
        quantity,
        color: selectedColor || undefined,
      }),
    );
    setToast(true);
    window.setTimeout(() => setToast(false), 1800);
  };

  return (
    <motion.div
      className="mx-auto w-full max-w-5xl px-4 py-12"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-3xl border bg-muted">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={activeImage}
                alt={product.name}
                className="h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
              />
            </AnimatePresence>
          </div>
          {images.length > 1 ? (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {images.map((image) => (
                <button
                  key={image}
                  type="button"
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border ${
                    activeImage === image
                      ? "border-primary"
                      : "border-border/70"
                  }`}
                  onClick={() => setActiveImage(image)}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold">{product.name}</h1>
            <p className="text-sm text-muted-foreground">{product.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-2xl font-semibold text-foreground">
              ৳{discountedPrice.toLocaleString("en-BD")}
            </span>
            {hasDiscount ? (
              <span className="text-sm text-muted-foreground line-through">
                ৳{product.price.toLocaleString("en-BD")}
              </span>
            ) : null}
            {hasDiscount ? (
              <Badge className="bg-primary/10 text-primary hover:bg-primary/10">
                {hasDiscountPrice
                  ? "Sale"
                  : `${discountPercent}% OFF`}
              </Badge>
            ) : null}
            <Badge
              variant="outline"
              className={isOutOfStock ? "border-red-500 text-red-500" : "border-emerald-500 text-emerald-600"}
            >
              {isOutOfStock ? "Out of Stock" : "In Stock"}
            </Badge>
          </div>

          <Badge variant="secondary" className="w-fit">
            Perfect for ages {product.ageRange} 🎈
          </Badge>

          <div className="space-y-3">
            <div className="text-sm font-medium text-foreground">Color</div>
            <div className="flex flex-wrap gap-2">
              {product.colors?.length ? (
                product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`h-10 w-10 rounded-full border-2 transition ${
                      selectedColor === color
                        ? "border-primary ring-2 ring-primary/40"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Select ${color}`}
                  />
                ))
              ) : (
                <span className="text-sm text-muted-foreground">
                  No variants available.
                </span>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-medium text-foreground">Quantity</div>
            <div className="inline-flex items-center gap-3 rounded-full border bg-background px-3 py-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity <= 1 || isOutOfStock}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-6 text-center text-sm font-medium">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() =>
                  setQuantity((prev) => Math.min(maxQty, prev + 1))
                }
                disabled={quantity >= maxQty || isOutOfStock}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              className="rounded-full px-6"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" />
              {isOutOfStock ? "Out of stock" : "Add to cart"}
            </Button>
            <WishlistButton
              productId={product.id}
              variant="outline"
              className="rounded-full px-4"
              showLabel
            />
          </div>

          <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
            {isOutOfStock
              ? "Currently out of stock. Check back soon!"
              : `${stock} in stock`}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Tabs defaultValue="description">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="description">{product.description}</TabsContent>
          <TabsContent value="details">
            <div className="space-y-2">
              <div>Category: {product.category ?? product.categorySlug}</div>
              <div>Age Range: {product.ageRange}</div>
              <div>Colors: {product.colors?.join(", ") ?? "N/A"}</div>
              <div>Stock: {stock}</div>
            </div>
          </TabsContent>
          <TabsContent value="reviews">
            Reviews are coming soon. Stay tuned! ✨
          </TabsContent>
        </Tabs>
      </div>

      {relatedProducts.length ? (
        <motion.div
          className="mt-12 space-y-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <h2 className="text-2xl font-semibold">You might also love</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <div key={item.id} className="min-w-[240px] md:min-w-0">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </motion.div>
      ) : null}

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg"
          >
            Added to cart 🧸
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
