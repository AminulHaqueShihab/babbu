import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "@/lib/types";
import { AUTH_TOKEN_KEY } from "@/lib/auth/constants";

type WishlistItem = {
  productId: string;
  addedAt: string;
  product?: Product;
};

type WishlistResponse = {
  items: WishlistItem[];
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include",
    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
        if (token) {
          headers.set("authorization", `Bearer ${token}`);
        }
      }
      return headers;
    },
  }),
  tagTypes: ["Wishlist"],
  endpoints: (builder) => ({
    getProductById: builder.query<Product, string>({
      query: (id: string) => `/products/${id}`,
    }),
    getWishlist: builder.query<WishlistResponse, void>({
      query: () => "/wishlist",
      providesTags: ["Wishlist"],
    }),
    addWishlist: builder.mutation<void, { productId: string }>({
      query: (body) => ({
        url: "/wishlist/add",
        method: "POST",
        body,
      }),
      async onQueryStarted({ productId }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          api.util.updateQueryData("getWishlist", undefined, (draft) => {
            draft.items.push({
              productId,
              addedAt: new Date().toISOString(),
            });
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: ["Wishlist"],
    }),
    removeWishlist: builder.mutation<void, { productId: string }>({
      query: (body) => ({
        url: "/wishlist/remove",
        method: "DELETE",
        body,
      }),
      async onQueryStarted({ productId }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          api.util.updateQueryData("getWishlist", undefined, (draft) => {
            draft.items = draft.items.filter((item) => item.productId !== productId);
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
      invalidatesTags: ["Wishlist"],
    }),
    placeOrder: builder.mutation<{ orderId: string }, PlaceOrderPayload>({
      query: (body) => ({
        url: "/orders",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetProductByIdQuery,
  useGetWishlistQuery,
  useAddWishlistMutation,
  useRemoveWishlistMutation,
  usePlaceOrderMutation,
} = api;

export type PlaceOrderPayload = {
  items: {
    productId: string;
    name: string;
    image: string;
    color?: string;
    quantity: number;
    price: number;
  }[];
  shippingAddress: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  paymentMethod: "COD" | "BKASH_MANUAL";
  transactionId?: string;
};
