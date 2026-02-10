import { motion } from "framer-motion";

export type CheckoutFormValues = {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
};

type CheckoutFormProps = {
  values: CheckoutFormValues;
  errors: Partial<Record<keyof CheckoutFormValues, string>>;
  onChange: (next: CheckoutFormValues) => void;
};

export function CheckoutForm({ values, errors, onChange }: CheckoutFormProps) {
  const update = (key: keyof CheckoutFormValues, value: string) => {
    onChange({ ...values, [key]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-xs font-medium text-muted-foreground">
          Full name *
          <input
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            className="h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.name ? (
            <span className="text-xs text-red-500">{errors.name}</span>
          ) : null}
        </label>
        <label className="space-y-2 text-xs font-medium text-muted-foreground">
          Mobile number *
          <input
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="01XXXXXXXXX"
            className="h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.phone ? (
            <span className="text-xs text-red-500">{errors.phone}</span>
          ) : null}
        </label>
      </div>
      <label className="space-y-2 text-xs font-medium text-muted-foreground">
        Email (optional)
        <input
          value={values.email ?? ""}
          onChange={(event) => update("email", event.target.value)}
          className="h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="space-y-2 text-xs font-medium text-muted-foreground">
        Address line *
        <input
          value={values.address}
          onChange={(event) => update("address", event.target.value)}
          className="h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {errors.address ? (
          <span className="text-xs text-red-500">{errors.address}</span>
        ) : null}
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-xs font-medium text-muted-foreground">
          City *
          <input
            value={values.city}
            onChange={(event) => update("city", event.target.value)}
            className="h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.city ? (
            <span className="text-xs text-red-500">{errors.city}</span>
          ) : null}
        </label>
        <label className="space-y-2 text-xs font-medium text-muted-foreground">
          Postal code *
          <input
            value={values.postalCode}
            onChange={(event) => update("postalCode", event.target.value)}
            className="h-11 w-full rounded-2xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {errors.postalCode ? (
            <span className="text-xs text-red-500">{errors.postalCode}</span>
          ) : null}
        </label>
      </div>
      <label className="space-y-2 text-xs font-medium text-muted-foreground">
        Delivery notes (optional)
        <textarea
          value={values.notes ?? ""}
          onChange={(event) => update("notes", event.target.value)}
          className="min-h-[96px] w-full rounded-2xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
    </motion.div>
  );
}
