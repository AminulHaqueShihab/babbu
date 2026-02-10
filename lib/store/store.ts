import { configureStore } from "@reduxjs/toolkit";
import { api } from "@/lib/store/api";
import { cartReducer, type CartState } from "@/lib/store/cart-slice";

export const makeStore = (preloadedState?: { cart?: CartState }) =>
  configureStore({
    reducer: {
      [api.reducerPath]: api.reducer,
      cart: cartReducer,
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(api.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
