import Link from "next/link";

type CategoryCardProps = {
  name: string;
  slug?: string;
  imageSrc: string;
};

export function CategoryCard({ name, slug, imageSrc }: CategoryCardProps) {
  const href = slug ? `/shop?category=${encodeURIComponent(slug)}` : "/shop";

  return (
    <Link href={href} className="group flex w-full max-w-[180px] flex-col items-center">
      <span className="relative aspect-square w-full overflow-hidden rounded-full border-8 border-primary/40 bg-card shadow-sm transition group-hover:scale-105 group-hover:shadow-md">
        <img
          src={imageSrc}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </span>
      <span className="mt-3 text-sm font-medium text-foreground">{name}</span>
    </Link>
  );
}
