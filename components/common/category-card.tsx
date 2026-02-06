import Link from "next/link";

type CategoryCardProps = {
  name: string;
  slug?: string;
  imageSrc: string;
};

export function CategoryCard({ name, slug, imageSrc }: CategoryCardProps) {
  const href = slug ? `/shop?category=${encodeURIComponent(slug)}` : "/shop";

  return (
    <Link
      href={href}
      className="group relative aspect-square w-full max-w-[180px] overflow-hidden rounded-full border bg-card shadow-sm transition hover:scale-105 hover:shadow-md"
    >
      <img
        src={imageSrc}
        alt={name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <span className="sr-only">{name}</span>
    </Link>
  );
}
