import type { CartState } from "@/lib/store/cart-slice";

export const CART_STORAGE_KEY = "babbu-cart";

const emptyState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

export function loadCartState(): CartState {
  if (typeof window === "undefined") return emptyState;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as CartState;
    if (!parsed?.items) return emptyState;
    return parsed;
  } catch {
    return emptyState;
  }
}

export function saveCartState(state: CartState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore persistence errors
  }
}
