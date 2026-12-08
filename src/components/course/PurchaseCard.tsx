import { useId, useState, type FormEvent } from "react"
import { AlarmClock, Check, Gift, Play, Share2, Tag as TagIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Course } from "@/data/courses"
import { useAddToCart } from "@/hooks/useAddToCart"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { useCart, useInCart } from "@/store/cart"
import { useIsOwned } from "@/store/progress"
import { courseIncludes } from "./course-includes"
import { CourseCover } from "./CourseCover"
import { PriceTag } from "./PriceTag"
import { WishlistButton } from "./WishlistButton"

const swap = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.3, ease } },
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.15 } },
}

/** Primary action: Add to cart → green "Added · Go to cart"; owned → "Go to course". Shared with the mobile bar. */
export function CartAction({ course, className }: { course: Course; className?: string }) {
  const inCart = useInCart(course.id)
  const owned = useIsOwned(course.id)
  const addToCart = useAddToCart()
  const state = owned ? "owned" : inCart ? "added" : "add"

  return (
    <div className={cn("grid", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={state} {...swap} className="col-start-1 row-start-1 grid">
          {state === "owned" && (
            <Button asChild size="lg">
              <Link to={`/learn/${course.slug}`}>Go to course</Link>
            </Button>
          )}
          {state === "added" && (
            <Button asChild size="lg" variant="secondary" className="border-green bg-green-bg text-green hover:bg-green-bg hover:text-green">
              <Link to="/cart">
                <Check aria-hidden="true" /> Added · Go to cart
              </Link>
            </Button>
          )}
          {state === "add" && (
            <Button size="lg" onClick={() => addToCart(course)}>
              Add to cart
            </Button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

type PurchaseCardProps = {
  course: Course
  onPreview: () => void
  className?: string
}

/** Course purchase card: preview cover, price, cart/buy/wishlist, includes list, share/gift/coupon. */
export function PurchaseCard({ course, onPreview, className }: PurchaseCardProps) {
  const owned = useIsOwned(course.id)
  const add = useCart((s) => s.add)
  const navigate = useNavigate()

  const buyNow = () => {
    add(course.id)
    navigate("/checkout")
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied", { description: "Share it with a friend." })
    } catch {
      toast("Couldn’t copy the link", { description: window.location.href })
    }
  }

  return (
    <div className={cn("overflow-hidden rounded-[20px] border border-line bg-surface shadow-pop", className)}>
      <button
        type="button"
        onClick={onPreview}
        className="group/preview relative block w-full cursor-pointer outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        aria-label={`Preview this course: ${course.title}`}
      >
        <CourseCover course={course} size="lg" glyph={false} title={false} />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/50 to-ink/10" aria-hidden="true" />
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3" aria-hidden="true">
          <span className="relative grid size-16 place-items-center rounded-full bg-white text-ink shadow-pop transition-transform duration-300 group-hover/preview:scale-108">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s]" />
            <Play className="relative ml-0.5 size-6" fill="currentColor" />
          </span>
          <span className="rounded-full bg-ink/60 px-3 py-1 text-[13px] font-bold text-white">Preview this course</span>
        </span>
      </button>

      <div className="flex flex-col gap-4 p-6">
        {owned ? (
          <p className="font-display text-[19px] font-semibold">You own this course</p>
        ) : (
          <div className="flex flex-col gap-1.5">
            <PriceTag course={course} size="xl" showOff />
            <p className="flex items-center gap-1.5 text-sm font-semibold text-red">
              <AlarmClock className="size-4" aria-hidden="true" /> 2 days left at this price
            </p>
          </div>
        )}

        <CartAction course={course} />

        {!owned && (
          <div className="flex gap-2.5">
            <Button size="lg" variant="secondary" className="flex-1" onClick={buyNow}>
              Buy now
            </Button>
            <WishlistButton courseId={course.id} courseTitle={course.title} variant="inline" className="size-[54px] rounded-xl" />
          </div>
        )}

        <p className="text-center text-[12.5px] text-ink-3">30-day money-back guarantee · Lifetime access</p>

        <div className="flex flex-col gap-2.5">
          <h2 className="font-sans text-[15px] font-bold tracking-normal">This course includes:</h2>
          <ul className="flex flex-col gap-2">
            {courseIncludes(course).map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm text-ink-2">
                <Icon className="size-4 shrink-0 text-ink-3" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-between gap-1 border-t border-line pt-3">
          <Button variant="ghost" size="sm" onClick={share}>
            <Share2 aria-hidden="true" /> Share
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toast("Gifting isn’t part of this demo", { description: "Lumio is a front-end prototype." })}
          >
            <Gift aria-hidden="true" /> Gift this course
          </Button>
          {!owned && <CouponToggle />}
        </div>
      </div>
    </div>
  )
}

/** "Apply coupon" reveals a small input; any code is accepted visually but the demo price doesn't change. */
function CouponToggle() {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState("")
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const id = useId()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const c = code.trim().toUpperCase()
    if (!c) return setMessage({ ok: false, text: "Enter a coupon code." })
    setMessage({ ok: true, text: `${c} is valid. You already have the best price for this course.` })
  }

  return (
    <>
      <Button variant="ghost" size="sm" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <TagIcon aria-hidden="true" /> Apply coupon
      </Button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.form
            id={id}
            onSubmit={submit}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="flex w-full flex-col gap-2 pt-1"
          >
            <div className="flex gap-2">
              <label htmlFor={`${id}-code`} className="sr-only">
                Coupon code
              </label>
              <Input
                id={`${id}-code`}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value)
                  setMessage(null)
                }}
                placeholder="Enter coupon"
                autoFocus
                className="h-10 uppercase placeholder:normal-case"
                aria-describedby={message ? `${id}-msg` : undefined}
              />
              <Button type="submit" size="sm">
                Apply
              </Button>
            </div>
            {message && (
              <p id={`${id}-msg`} role="status" className={cn("text-[12.5px]", message.ok ? "text-green" : "text-red")}>
                {message.text}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </>
  )
}
