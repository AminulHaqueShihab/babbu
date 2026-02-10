"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "@/lib/store/store";
import { loadCartState, saveCartState } from "@/lib/store/cart-storage";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    const preloadedCart = loadCartState();
    storeRef.current = makeStore({ cart: preloadedCart });
  }

  useEffect(() => {
    const store = storeRef.current;
    if (!store) return;
    const unsubscribe = store.subscribe(() => {
      const { cart } = store.getState();
      saveCartState(cart);
    });
    return () => unsubscribe();
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
