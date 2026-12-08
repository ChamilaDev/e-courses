import { useEffect, useMemo, useState, type ReactNode } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Lock, ShieldCheck, ShoppingCart } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Controller, useForm, useWatch, type FieldError } from "react-hook-form"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { CheckoutSuccess } from "@/components/checkout/CheckoutSuccess"
import { CourseCover } from "@/components/course/CourseCover"
import { PriceTag } from "@/components/course/PriceTag"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { courseById, type Course } from "@/data/courses"
import {
  checkoutSchema,
  countries,
  countryNames,
  formatCardNumber,
  formatExpiry,
  type CheckoutValues,
  type PaymentMethod,
} from "@/lib/checkout-schema"
import { ease, rise, stagger } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { useCart, useCartTotals } from "@/store/cart"
import { useProgress } from "@/store/progress"
import { useSession } from "@/store/session"

const PROCESSING_MS = 1200

export default function Checkout() {
  const [purchasedIds, setPurchasedIds] = useState<string[] | null>(null)
  const purchased = useMemo(
    () => (purchasedIds ?? []).map(courseById).filter((c): c is Course => Boolean(c)),
    [purchasedIds]
  )
  const count = useCart((s) => s.items.length)

  if (purchasedIds) return <CheckoutSuccess purchased={purchased} />
  if (count === 0) return <EmptyCheckout />
  return <CheckoutForm onDone={setPurchasedIds} />
}

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"]
const coursesText = (n: number) => `${numberWords[n] ?? n} ${n === 1 ? "course" : "courses"}`

const methodOptions: { id: PaymentMethod; label: string; short: string; logo: string; note: string }[] = [
  { id: "card", label: "Credit or debit card", short: "VISA", logo: "bg-visa text-white", note: "Visa, Mastercard, Amex" },
  { id: "paypal", label: "PayPal", short: "PP", logo: "bg-paypal-bg text-paypal", note: "You’ll be redirected" },
  { id: "gpay", label: "Google Pay", short: "G Pay", logo: "bg-sunken text-ink", note: "Fast checkout" },
]

const legend = "mb-3.5 font-display text-h3"

function CheckoutForm({ onDone }: { onDone: (ids: string[]) => void }) {
  const totals = useCartTotals()
  const items = useCart((s) => s.items)
  const coupon = useCart((s) => s.coupon)
  const clear = useCart((s) => s.clear)
  const enroll = useProgress((s) => s.enroll)
  const userName = useSession((s) => s.user?.name)
  const [processing, setProcessing] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: {
      country: "Sri Lanka",
      province: undefined,
      method: "card",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
      saveCard: false,
    },
  })
  const country = useWatch({ control, name: "country" })

  // mock payment: after PROCESSING_MS enroll the cart's courses and clear it (cancelled if the page unmounts)
  useEffect(() => {
    if (!processing) return
    const t = window.setTimeout(() => {
      const ids = [...items]
      // show the success view first, so clearing the cart never flashes the empty state
      onDone(ids)
      enroll(ids)
      clear()
      window.scrollTo({ top: 0 })
    }, PROCESSING_MS)
    return () => window.clearTimeout(t)
  }, [processing, items, enroll, clear, onDone])

  const onSubmit = () => setProcessing(true)

  return (
    <main className="wrap grid max-w-[1120px] items-start gap-12 pt-10 pb-20 lg:grid-cols-[minmax(0,1fr)_400px]">
      <title>Checkout | Lumio</title>
      <motion.form
        id="checkout-form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        variants={stagger(0.06)}
        initial="hidden"
        animate="show"
        className="flex min-w-0 flex-col gap-8"
      >
        <motion.div variants={rise} className="flex flex-col gap-1.5">
          <h1 className="text-h1">Checkout</h1>
          <p className="text-ink-2">{coursesText(totals.count)}, lifetime access. Takes less than a minute.</p>
        </motion.div>

        <motion.fieldset variants={rise} className="flex flex-col gap-4">
          <legend className={legend}>Billing address</legend>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Field id="country" label="Country">
              <Controller
                control={control}
                name="country"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(v) => {
                      field.onChange(v)
                      setValue("province", undefined)
                    }}
                  >
                    <SelectTrigger id="country" ref={field.ref} className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countryNames.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
            <Field id="province" label="Province" optional>
              <Controller
                control={control}
                name="province"
                render={({ field }) => (
                  <Select key={country} value={field.value ?? ""} onValueChange={field.onChange}>
                    <SelectTrigger id="province" ref={field.ref} className="w-full">
                      <SelectValue placeholder="Select a province" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries[country].map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </Field>
          </div>
          <p className="text-[12.5px] text-ink-3">Lumio is required by law to collect applicable taxes based on your country.</p>
        </motion.fieldset>

        <motion.fieldset variants={rise} className="flex flex-col">
          <legend className={cn(legend, "flex items-center gap-3")}>
            Payment method
            <span className="flex items-center gap-1 font-sans text-[12.5px] font-medium text-ink-3">
              <Lock className="size-3.5" aria-hidden="true" /> Secured connection
            </span>
          </legend>
          <Controller
            control={control}
            name="method"
            render={({ field }) => (
              <RadioGroup value={field.value} onValueChange={field.onChange} aria-label="Payment method" className="gap-3">
                {methodOptions.map((m) => {
                  const selected = field.value === m.id
                  return (
                    <motion.div
                      key={m.id}
                      layout="position"
                      className={cn(
                        "rounded-xl border bg-surface transition-[border-color,box-shadow] duration-200",
                        selected ? "border-brand shadow-[0_0_0_1px_var(--color-brand)]" : "border-line hover:border-line-2"
                      )}
                    >
                      <label htmlFor={`pay-${m.id}`} className="flex cursor-pointer items-center gap-3.5 px-[18px] py-4">
                        <RadioGroupItem value={m.id} id={`pay-${m.id}`} />
                        <span
                          className={cn("grid h-7 w-10 shrink-0 place-items-center rounded-md text-[11px] font-extrabold", m.logo)}
                          aria-hidden="true"
                        >
                          {m.short}
                        </span>
                        <b className="text-ink">{m.label}</b>
                        <span className="grow" />
                        <span className="hidden text-[12.5px] text-ink-3 sm:inline">{m.note}</span>
                      </label>
                      <AnimatePresence initial={false}>
                        {m.id === "card" && selected && (
                          <motion.div
                            key="card-form"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease } }}
                            exit={{ opacity: 0, transition: { duration: 0.12 } }}
                            className="flex flex-col gap-3.5 px-[18px] pb-5 sm:pl-[52px]"
                          >
                            <Field id="cardName" label="Name on card" error={errors.cardName}>
                              <Input
                                id="cardName"
                                autoComplete="cc-name"
                                placeholder={userName ?? "Name on card"}
                                {...register("cardName")}
                                {...fieldA11y("cardName", errors.cardName)}
                              />
                            </Field>
                            <Field id="cardNumber" label="Card number" error={errors.cardNumber}>
                              <Controller
                                control={control}
                                name="cardNumber"
                                render={({ field: f }) => (
                                  <Input
                                    id="cardNumber"
                                    inputMode="numeric"
                                    autoComplete="cc-number"
                                    placeholder="1234 5678 9012 3456"
                                    ref={f.ref}
                                    name={f.name}
                                    value={f.value}
                                    onBlur={f.onBlur}
                                    onChange={(e) => f.onChange(formatCardNumber(e.target.value))}
                                    {...fieldA11y("cardNumber", errors.cardNumber)}
                                  />
                                )}
                              />
                            </Field>
                            <div className="grid gap-3.5 sm:grid-cols-2">
                              <Field id="expiry" label="Expiry date" error={errors.expiry}>
                                <Controller
                                  control={control}
                                  name="expiry"
                                  render={({ field: f }) => (
                                    <Input
                                      id="expiry"
                                      inputMode="numeric"
                                      autoComplete="cc-exp"
                                      placeholder="MM / YY"
                                      ref={f.ref}
                                      name={f.name}
                                      value={f.value}
                                      onBlur={f.onBlur}
                                      onChange={(e) => f.onChange(formatExpiry(e.target.value))}
                                      {...fieldA11y("expiry", errors.expiry)}
                                    />
                                  )}
                                />
                              </Field>
                              <Field id="cvc" label="CVC / CVV" error={errors.cvc}>
                                <Input
                                  id="cvc"
                                  inputMode="numeric"
                                  autoComplete="cc-csc"
                                  placeholder="123"
                                  maxLength={4}
                                  {...register("cvc")}
                                  {...fieldA11y("cvc", errors.cvc)}
                                />
                              </Field>
                            </div>
                            <Controller
                              control={control}
                              name="saveCard"
                              render={({ field: f }) => (
                                <div className="flex items-center gap-2.5 pt-1">
                                  <Checkbox id="saveCard" checked={f.value} onCheckedChange={(c) => f.onChange(c === true)} />
                                  <Label htmlFor="saveCard" className="font-medium text-ink-2">
                                    Securely save this card for future purchases
                                  </Label>
                                </div>
                              )}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </RadioGroup>
            )}
          />
        </motion.fieldset>

        <motion.section variants={rise} aria-labelledby="order-title" className="flex flex-col">
          <h2 id="order-title" className="mb-1 font-display text-h3">
            Order details <span className="font-sans text-[15px] font-medium text-ink-3">({coursesText(totals.count).toLowerCase()})</span>
          </h2>
          <ul>
            {totals.courses.map((c) => (
              <li key={c.id} className="flex items-center gap-3.5 border-b border-line py-3">
                <CourseCover course={c} size="sm" glyph={false} title={false} className="w-[88px] shrink-0" />
                <span className="flex-1 text-sm font-semibold text-ink">{c.title}</span>
                <PriceTag course={c} size="sm" stacked />
              </li>
            ))}
          </ul>
        </motion.section>
      </motion.form>

      <motion.aside
        aria-label="Order summary"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.2 }}
        className="flex flex-col gap-3.5 rounded-xl border border-line bg-surface p-[26px] shadow-xs lg:sticky lg:top-6"
      >
        <h2 className="font-display text-h3">Summary</h2>
        <Row label="Original price" value={totals.originalLabel} />
        <Row label={`Discounts (${totals.percentSaved}% off)`} value={`−${totals.savingsLabel}`} />
        {coupon && <p className="-mt-1.5 text-[12.5px] text-ink-3">Includes coupon {coupon}</p>}
        <div className="flex items-baseline justify-between border-t border-line pt-3.5">
          <b>Total ({coursesText(totals.count).toLowerCase()})</b>
          <b className="font-display text-[22px] text-ink tabular-nums">{totals.totalLabel}</b>
        </div>
        <p className="text-[12.5px] text-ink-3">
          By completing your purchase you agree to our{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              toast("That page isn’t part of this demo", { description: "Lumio is a front-end prototype." })
            }}
            className="rounded-sm font-semibold text-brand underline outline-none focus-visible:outline-2 focus-visible:outline-brand"
          >
            Terms of Service
          </a>
          .
        </p>
        <Button type="submit" form="checkout-form" size="lg" className="w-full" disabled={processing} aria-busy={processing}>
          {processing ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" /> Processing…
            </>
          ) : (
            <>
              <Lock aria-hidden="true" /> Complete purchase · {totals.totalLabel}
            </>
          )}
        </Button>
        <p className="sr-only" role="status">
          {processing ? "Processing your payment" : ""}
        </p>
        <div className="flex items-start gap-3 rounded-xl bg-green-bg p-3.5">
          <ShieldCheck className="size-5 shrink-0 text-green" aria-hidden="true" />
          <div className="flex flex-col">
            <b className="text-sm text-green">30-day money-back guarantee</b>
            <span className="text-[12.5px] text-ink-2">Not satisfied? Get a full refund within 30 days.</span>
          </div>
        </div>
      </motion.aside>
    </main>
  )
}

const fieldA11y = (id: string, error?: FieldError) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
})

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: FieldError; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-ink-3">(optional)</span>}
      </Label>
      {children}
      <AnimatePresence initial={false}>
        {error?.message && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[12.5px] font-medium text-red"
          >
            {error.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-ink-2">
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  )
}

function EmptyCheckout() {
  return (
    <main className="wrap flex max-w-[560px] flex-col items-center gap-3 pt-20 pb-28 text-center">
      <title>Checkout | Lumio</title>
      <span className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand" aria-hidden="true">
        <ShoppingCart className="size-7" />
      </span>
      <h1 className="text-h1">Nothing to check out yet</h1>
      <p className="text-lead text-ink-2">Your cart is empty. Find a course you’ll love, then come back here to enroll.</p>
      <Button asChild size="lg" className="mt-3">
        <Link to="/courses">Browse courses</Link>
      </Button>
    </main>
  )
}
