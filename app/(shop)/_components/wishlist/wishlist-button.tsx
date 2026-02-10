"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AUTH_TOKEN_KEY } from "@/lib/auth/constants";
import {
  useAddWishlistMutation,
  useGetWishlistQuery,
  useRemoveWishlistMutation,
} from "@/lib/store/api";

type WishlistButtonProps = {
  productId: string;
  variant?: "ghost" | "outline";
  className?: string;
  showLabel?: boolean;
};

export function WishlistButton({
  productId,
  variant = "ghost",
  className,
  showLabel = false,
}: WishlistButtonProps) {
  const router = useRouter();
  const token =
    typeof window !== "undefined"
      ? window.localStorage.getItem(AUTH_TOKEN_KEY)
      : null;

  const { data } = useGetWishlistQuery(undefined, { skip: !token });
  const [addWishlist, { isLoading: isAdding }] = useAddWishlistMutation();
  const [removeWishlist, { isLoading: isRemoving }] = useRemoveWishlistMutation();

  const isWishlisted = useMemo(
    () => data?.items.some((item) => item.productId === productId),
    [data?.items, productId],
  );

  const handleClick = async () => {
    if (!token) {
      router.push("/login");
      return;
    }
    if (isWishlisted) {
      await removeWishlist({ productId });
    } else {
      await addWishlist({ productId });
    }
  };

  return (
    <Button
      variant={variant}
      size={showLabel ? "default" : "icon"}
      className={className}
      onClick={handleClick}
      disabled={isAdding || isRemoving}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isWishlisted ? "filled" : "outline"}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className={isWishlisted ? "text-primary" : "text-foreground"}
        >
          <Heart className={isWishlisted ? "fill-current" : ""} />
        </motion.span>
      </AnimatePresence>
      {showLabel ? (
        <span className="ml-2 text-sm">
          {isWishlisted ? "Wishlisted" : "Wishlist"}
        </span>
      ) : null}
    </Button>
  );
}
