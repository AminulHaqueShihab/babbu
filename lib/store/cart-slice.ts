import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/lib/types";

export type CartItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  discountPrice?: number;
  color?: string;
  quantity: number;
  stock: number;
};

export type CartState = {
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
};

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

type AddToCartPayload = {
  product: Product;
  quantity: number;
  color?: string;
};

type UpdateQuantityPayload = {
  productId: string;
  color?: string;
  quantity: number;
};

type RemovePayload = {
  productId: string;
  color?: string;
};

const calculateTotals = (items: CartItem[]) => {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) =>
      sum +
      item.quantity * (item.discountPrice ?? item.price),
    0,
  );
  return { totalQuantity, totalPrice };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state, action: PayloadAction<CartState>) => action.payload,
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { product, quantity, color } = action.payload;
      const stock = product.stock ?? 0;
      if (stock <= 0) {
        return;
      }
      const existing = state.items.find(
        (item) => item.productId === product.id && item.color === color,
      );
      const nextQty = Math.max(1, Math.min(quantity, stock));

      if (existing) {
        existing.quantity = Math.min(existing.quantity + nextQty, existing.stock);
      } else {
        state.items.push({
          productId: product.id,
          name: product.name,
          image: product.imageUrl,
          price: product.price,
          discountPrice: product.discountPrice,
          quantity: nextQty,
          color,
          stock,
        });
      }

      Object.assign(state, calculateTotals(state.items));
    },
    removeFromCart: (state, action: PayloadAction<RemovePayload>) => {
      state.items = state.items.filter(
        (item) =>
          item.productId !== action.payload.productId ||
          item.color !== action.payload.color,
      );
      Object.assign(state, calculateTotals(state.items));
    },
    updateQuantity: (state, action: PayloadAction<UpdateQuantityPayload>) => {
      const { productId, color, quantity } = action.payload;
      const item = state.items.find(
        (entry) => entry.productId === productId && entry.color === color,
      );
      if (!item) return;

      if (quantity <= 0) {
        state.items = state.items.filter(
          (entry) =>
            entry.productId !== productId || entry.color !== color,
        );
      } else {
        item.quantity = Math.min(quantity, item.stock);
      }

      Object.assign(state, calculateTotals(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  hydrateCart,
} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
