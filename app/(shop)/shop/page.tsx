import { ProductCard } from "@/app/(shop)/_components";
import { featuredProducts } from "@/lib/constants";

export default function ShopPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <section className="space-y-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight">Shop</h1>
          <p className="text-muted-foreground">
            Browse playful collections, curated for every age and adventure.
          </p>
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {["Playhouses", "Educational", "Baby", "Outdoor", "Gifts"].map(
              (label) => (
                <span
                  key={label}
                  className="rounded-full bg-muted px-3 py-1"
                >
                  {label}
                </span>
              ),
            )}
          </div>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
