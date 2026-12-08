import { useId, useState, type FormEvent } from "react"
import { ArrowRight, ShieldCheck, Tag as TagIcon, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { useCart, type CartTotals } from "@/store/cart"

const swap = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
}

/** Right column of /cart: total, original, savings, checkout, promotions and the guarantee card. */
export function CartSummary({ totals }: { totals: CartTotals }) {
  return (
    <div className="flex flex-col gap-4">
      <section aria-labelledby="summary-title" className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-6 shadow-xs">
        <h2 id="summary-title" className="text-[15px] font-semibold text-ink-3">
          Total
        </h2>
        {/* keyed on the total so it fades when the cart changes */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={totals.totalLabel} {...swap} className="flex flex-col gap-1">
            <p className="font-display text-[36px] leading-none font-semibold text-ink">{totals.totalLabel}</p>
            {totals.savings > 0 && (
              <>
                <p className="text-[15px] text-ink-3 line-through">
                  <span className="sr-only">Original price </span>
                  {totals.originalLabel}
                </p>
                <p className="text-sm font-semibold text-green">
                  You save {totals.savingsLabel} ({totals.percentSaved}% off)
                </p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <Button asChild size="lg" className="mt-2">
          <Link to="/checkout">
            Proceed to checkout <ArrowRight data-arrow aria-hidden="true" />
          </Link>
        </Button>
        <p className="text-center text-[12.5px] text-ink-3">You won’t be charged yet</p>
        <Promotions />
      </section>

      <div className="flex items-start gap-3 rounded-xl bg-green-bg p-4">
        <ShieldCheck className="size-5 shrink-0 text-green" aria-hidden="true" />
        <div className="flex flex-col">
          <p className="text-sm font-bold text-green">30-day money-back guarantee</p>
          <p className="text-[12.5px] text-ink-2">Full refund if a course isn’t right for you.</p>
        </div>
      </div>
    </div>
  )
}

const CODE = /^[A-Z0-9]{4,16}$/

/** Applied-coupon chip + coupon input. Demo prices already include the discount, so codes change nothing. */
function Promotions() {
  const coupon = useCart((s) => s.coupon)
  const applyCoupon = useCart((s) => s.applyCoupon)
  const removeCoupon = useCart((s) => s.removeCoupon)
  const [code, setCode] = useState("")
  const [error, setError] = useState<string | null>(null)
  const id = useId()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const c = code.trim().toUpperCase()
    if (!c) return setError("Enter a coupon code.")
    if (!CODE.test(c)) return setError("Coupon codes are 4–16 letters or numbers.")
    applyCoupon(c)
    setCode("")
    setError(null)
  }

  return (
    <div className="mt-2 flex flex-col gap-3 border-t border-line pt-4">
      <h3 className="font-sans text-[15px] font-bold tracking-normal">Promotions</h3>
      <AnimatePresence initial={false} mode="popLayout">
        {coupon && (
          <motion.div
            key={coupon}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.3, ease } }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
            className="flex items-center gap-2 rounded-lg border border-dashed border-brand-line bg-brand-soft py-2 pr-1.5 pl-3 text-sm"
          >
            <TagIcon className="size-4 text-brand" aria-hidden="true" />
            <span className="flex-1 text-ink-2">
              <b className="text-brand-ink">{coupon}</b> is applied
            </span>
            <button
              type="button"
              onClick={removeCoupon}
              aria-label={`Remove coupon ${coupon}`}
              className="grid size-8 cursor-pointer place-items-center rounded-md text-ink-3 outline-none hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <form onSubmit={submit} className="flex flex-col gap-1.5" noValidate>
        <label htmlFor={`${id}-code`} className="sr-only">
          Coupon code
        </label>
        <div className="flex gap-2">
          <Input
            id={`${id}-code`}
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setError(null)
            }}
            placeholder="Coupon code"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-err` : undefined}
            className={cn("h-10 uppercase placeholder:normal-case")}
          />
          <Button type="submit" variant="secondary" size="sm">
            Apply
          </Button>
        </div>
        {error && (
          <p id={`${id}-err`} role="alert" className="text-[12.5px] text-red">
            {error}
          </p>
        )}
      </form>
    </div>
  )
}
