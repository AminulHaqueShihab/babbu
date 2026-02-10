"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function OrderConfirmationPage() {
  const params = useParams<{ id: string }>();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 text-center">
      <h1 className="text-3xl font-semibold">Order placed successfully 🎉</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Your order ID is <span className="font-medium">{params?.id}</span>.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button className="rounded-full" asChild>
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    </div>
  );
}
