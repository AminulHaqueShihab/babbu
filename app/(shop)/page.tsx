import { Button } from "@/components/ui/button";
import { Hero } from "@/components/layout/hero";
import { CategoryCard } from "@/components/common";
import { categories } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="space-y-14">
     
      <Hero />

      <section className="space-y-6 px-8">
        <div>
          <h2 className="text-2xl font-semibold">Shop by category</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Click a category to jump straight into the shop filters.
          </p>
        </div>
        <div className="grid grid-cols-2 place-items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              name={category.name}
              slug={category.slug}
              imageSrc={category.imageSrc}
            />
          ))}
        </div>
      </section>

      <section className="rounded-3xl border bg-secondary/40 p-8 text-center shadow-sm md:p-12">
        <h2 className="text-2xl font-semibold">Ready for magical play?</h2>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">
          Build a wish list for birthdays, gifts, and everyday adventures.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button className="rounded-full">Start Shopping</Button>
          <Button variant="outline" className="rounded-full">
            Contact Us
          </Button>
        </div>
      </section>
    </div>
  );
}
