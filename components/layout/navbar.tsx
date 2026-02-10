"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, ShoppingBag } from "lucide-react";
import { ThemeToggle } from "@/components/common";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/lib/hooks";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const totalQuantity = useAppSelector((state) => state.cart.totalQuantity);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const brandTextClass = "text-primary-foreground";
  const subTextClass = "text-primary-foreground/80";
  const linkTextClass =
    "text-primary-foreground/80 hover:text-primary-foreground";
  const ctaClass =
    "bg-primary-foreground text-primary hover:bg-primary-foreground/90";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-primary/85 text-primary-foreground backdrop-blur shadow-sm"
          : "bg-primary"
      }`}
    >
      <div className="mx-auto flex h-16  items-center justify-between px-8 md:px-12">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link href="/" className="flex items-center gap-2">
            <span className={`text-xl font-semibold tracking-tight ${brandTextClass}`}>
              Babbu
            </span>
            <span className={`hidden text-sm sm:inline ${subTextClass}`}>
              Toys & Playhouses
            </span>
          </Link>
        </motion.div>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <motion.div key={link.href} whileHover={{ y: -2 }}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors ${linkTextClass}`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
          <ThemeToggle />
          <Link href="/cart" className="relative">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <span
              suppressHydrationWarning
              className={`absolute -right-1 -top-1 min-w-[20px] items-center justify-center rounded-full bg-primary-foreground px-1 text-[10px] font-semibold text-primary ${
                totalQuantity > 0 ? "inline-flex h-5" : "hidden"
              }`}
            >
              {totalQuantity}
            </span>
          </Link>
          <Button className={`rounded-full ${ctaClass}`}>Shop Now</Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Link href="/cart" className="relative">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <span
              suppressHydrationWarning
              className={`absolute -right-1 -top-1 min-w-[20px] items-center justify-center rounded-full bg-primary-foreground px-1 text-[10px] font-semibold text-primary ${
                totalQuantity > 0 ? "inline-flex h-5" : "hidden"
              }`}
            >
              {totalQuantity}
            </span>
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="text-primary">Babbu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <motion.div key={link.href} whileTap={{ scale: 0.98 }}>
                    <Link
                      href={link.href}
                      className="text-base font-medium text-foreground"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <Button className={`rounded-full ${ctaClass}`}>Shop Now</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
