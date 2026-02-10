import { Footer } from "@/components/layout";
import { Navbar } from "@/components/layout/navbar";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground" suppressHydrationWarning>
      <Navbar />
      <main className="w-full">{children}</main>
      <Footer />
    </div>
  );
}