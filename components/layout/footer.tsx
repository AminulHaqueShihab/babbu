import Link from "next/link";

const footerLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-primary">Babbu</p>
          <p className="text-sm text-muted-foreground">
            Playful toys and playhouses made with love.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-foreground/80">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Babbu. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
