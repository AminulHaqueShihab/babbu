"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckoutCartPreview } from "@/app/(shop)/_components/checkout/checkout-cart-preview";
import {
  CheckoutForm,
  type CheckoutFormValues,
} from "@/app/(shop)/_components/checkout/checkout-form";
import {
  PaymentSelector,
  type PaymentMethod,
} from "@/app/(shop)/_components/checkout/payment-selector";
import { OrderSummaryCard } from "@/app/(shop)/_components/checkout/order-summary-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AUTH_TOKEN_KEY } from "@/lib/auth/constants";
import { featuredProducts } from "@/lib/constants";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { clearCart } from "@/lib/store/cart-slice";
import { usePlaceOrderMutation } from "@/lib/store/api";

const CHECKOUT_STORAGE_KEY = "babbu-checkout";

const EMPTY_FORM: CheckoutFormValues = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  notes: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, totalPrice } = useAppSelector((state) => state.cart);
  const [placeOrder, { isLoading }] = usePlaceOrderMutation();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [transactionId, setTransactionId] = useState("");
  const [formValues, setFormValues] = useState<CheckoutFormValues>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof CheckoutFormValues, string>>
  >({});
  const [paymentError, setPaymentError] = useState<string | undefined>();
  const [toast, setToast] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(window.localStorage.getItem(AUTH_TOKEN_KEY));
      const saved = window.localStorage.getItem(CHECKOUT_STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as CheckoutFormValues;
          setFormValues({ ...EMPTY_FORM, ...parsed });
        } catch {
          setFormValues(EMPTY_FORM);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      CHECKOUT_STORAGE_KEY,
      JSON.stringify(formValues),
    );
  }, [formValues]);

  useEffect(() => {
    if (!items.length) {
      router.replace("/shop");
    }
  }, [items.length, router]);

  const deliveryFee = 80;
  const discount = 0;
  const total = totalPrice + deliveryFee - discount;

  const outOfStockItems = items.filter((item) => item.stock <= 0);
  const invalidItems = items.filter(
    (item) => !featuredProducts.find((product) => product.id === item.productId),
  );

  const validateForm = () => {
    const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};
    if (!formValues.name.trim()) errors.name = "Name is required";
    if (!formValues.phone.trim()) errors.phone = "Mobile is required";
    if (!formValues.address.trim()) errors.address = "Address is required";
    if (!formValues.city.trim()) errors.city = "City is required";
    if (!formValues.postalCode.trim())
      errors.postalCode = "Postal code is required";

    const phoneRegex = /^01[3-9]\d{8}$/;
    if (formValues.phone && !phoneRegex.test(formValues.phone)) {
      errors.phone = "Enter a valid BD mobile number";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!token) {
      router.push("/login?redirect=/checkout");
      return;
    }

    setPaymentError(undefined);

    if (!validateForm()) return;

    if (paymentMethod === "BKASH_MANUAL" && !transactionId.trim()) {
      setPaymentError("Transaction ID is required");
      return;
    }

    if (outOfStockItems.length || invalidItems.length) return;

    const payload = {
      items: items.map((item) => ({
        productId: item.productId,
        name: item.name,
        image: item.image,
        color: item.color,
        quantity: item.quantity,
        price: item.discountPrice ?? item.price,
      })),
      shippingAddress: {
        name: formValues.name,
        phone: formValues.phone,
        email: formValues.email || undefined,
        address: formValues.address,
        city: formValues.city,
        postalCode: formValues.postalCode,
        notes: formValues.notes || undefined,
      },
      paymentMethod:
        paymentMethod === "BKASH_MANUAL" ? "BKASH_MANUAL" : "COD",
      transactionId:
        paymentMethod === "BKASH_MANUAL" ? transactionId.trim() : undefined,
    };

    try {
      const response = await placeOrder(payload).unwrap();
      dispatch(clearCart());
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(CHECKOUT_STORAGE_KEY);
      }
      setToast(true);
      window.setTimeout(() => setToast(false), 1600);
      router.push(`/orders/${response.orderId}`);
    } catch {
      setPaymentError("Failed to place order. Try again.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="mb-6 space-y-2">
        <h1 className="text-3xl font-semibold">Checkout</h1>
        <p className="text-sm text-muted-foreground">
          Review your order and add delivery details.
        </p>
      </div>

      {(outOfStockItems.length > 0 || invalidItems.length > 0) && (
        <div className="mb-6 rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Some items are unavailable. Please remove them before placing order.
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <section className="space-y-4 rounded-3xl border bg-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Cart review</h2>
              <Badge variant="secondary">
                <span suppressHydrationWarning>{items.length}</span> items
              </Badge>
            </div>
            <CheckoutCartPreview items={items} />
          </section>

          <section className="space-y-4 rounded-3xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Delivery information</h2>
            <CheckoutForm
              values={formValues}
              errors={formErrors}
              onChange={setFormValues}
            />
          </section>

          <section className="space-y-4 rounded-3xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Payment method</h2>
            <PaymentSelector
              value={paymentMethod}
              onChange={setPaymentMethod}
              transactionId={transactionId}
              onTransactionChange={setTransactionId}
              error={paymentError}
            />
          </section>
        </div>

        <div className="space-y-6">
          <OrderSummaryCard
            subtotal={totalPrice}
            deliveryFee={deliveryFee}
            discount={discount}
            total={total}
            disabled={
              !items.length ||
              outOfStockItems.length > 0 ||
              invalidItems.length > 0 ||
              (paymentMethod === "BKASH_MANUAL" && !transactionId.trim()) ||
              !token
            }
            isLoading={isLoading}
            onPlaceOrder={handlePlaceOrder}
          />
          {!token ? (
            <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
              Please log in to place an order.
              <Button
                variant="outline"
                className="mt-3 w-full rounded-full"
                onClick={() => router.push("/login?redirect=/checkout")}
              >
                Go to login
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 right-6 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg"
          >
            Order placed successfully 🎉
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
