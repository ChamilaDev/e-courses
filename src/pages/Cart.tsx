import { useMemo } from "react"
import { ShoppingCart } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { CartSummary } from "@/components/cart/CartSummary"
import { CourseCard } from "@/components/course/CourseCard"
import { CourseCover } from "@/components/course/CourseCover"
import { CourseRow } from "@/components/course/CourseRow"
import { PriceTag } from "@/components/course/PriceTag"
import { Button } from "@/components/ui/button"
import { courseById, courses, type Course } from "@/data/courses"
import { ease, inView, rise, stagger } from "@/lib/motion"
import { useCart, useCartTotals } from "@/store/cart"
import { useProgress } from "@/store/progress"
import { useWishlist } from "@/store/wishlist"

const actionClass =
  "cursor-pointer rounded-sm text-[13.5px] font-semibold text-brand outline-none hover:text-brand-hover hover:underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

/** Rows leave by sliding and fading; the rest close the gap with layout (transform only). */
const rowMotion = {
  layout: true,
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  exit: { opacity: 0, x: -32, transition: { duration: 0.25, ease } },
} as const

export default function Cart() {
  const totals = useCartTotals()
  const savedIds = useCart((s) => s.saved)
  const saved = useMemo(() => savedIds.map(courseById).filter((c): c is Course => Boolean(c)), [savedIds])
  const empty = totals.count === 0

  return (
    <main className="wrap pt-10 pb-24">
      <title>Shopping cart | Lumio</title>
      <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="flex flex-col gap-1.5">
        <motion.h1 variants={rise} className="text-h1">
          Shopping cart
        </motion.h1>
        {!empty && (
          <motion.p variants={rise} className="text-ink-2" aria-live="polite">
            {totals.count === 1 ? "1 course" : `${totals.count} courses`} in cart
          </motion.p>
        )}
      </motion.div>

      <div className="mt-7 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-10">
          {empty ? (
            <EmptyCart />
          ) : (
            <section aria-label="Courses in your cart">
              <ul className="border-b border-line">
                <AnimatePresence initial={false} mode="popLayout">
                  {totals.courses.map((c) => (
                    <motion.li key={c.id} {...rowMotion}>
                      <CourseRow course={c} variant="cart" headingLevel="h2" actions={<CartActions course={c} />} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </section>
          )}

          <AnimatePresence initial={false}>
            {saved.length > 0 && (
              <motion.section
                key="saved"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-labelledby="saved-title"
                className="flex flex-col gap-2"
              >
                <h2 id="saved-title" className="font-display text-[22px] font-semibold">
                  Saved for later <span className="font-sans text-[15px] font-medium text-ink-3">({saved.length})</span>
                </h2>
                <ul>
                  <AnimatePresence initial={false} mode="popLayout">
                    {saved.map((c) => (
                      <motion.li key={c.id} {...rowMotion}>
                        <SavedRow course={c} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {!empty && (
          <motion.aside
            aria-label="Order summary"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="lg:sticky lg:top-6"
          >
            <CartSummary totals={totals} />
          </motion.aside>
        )}
      </div>

      <MightLike />
    </main>
  )
}

function CartActions({ course }: { course: Course }) {
  const remove = useCart((s) => s.remove)
  const add = useCart((s) => s.add)
  const saveForLater = useCart((s) => s.saveForLater)
  const addToWishlist = useWishlist((s) => s.add)

  return (
    <>
      <button
        type="button"
        className={actionClass}
        onClick={() => {
          remove(course.id)
          toast("Removed from cart", { description: course.title, action: { label: "Undo", onClick: () => add(course.id) } })
        }}
      >
        Remove
      </button>
      <button type="button" className={actionClass} onClick={() => saveForLater(course.id)}>
        Save for later
      </button>
      <button
        type="button"
        className={actionClass}
        onClick={() => {
          remove(course.id)
          addToWishlist(course.id)
          toast.success("Moved to your wishlist", { description: course.title })
        }}
      >
        Move to wishlist
      </button>
    </>
  )
}

function SavedRow({ course }: { course: Course }) {
  const moveToCart = useCart((s) => s.moveToCart)
  const removeSaved = useCart((s) => s.removeSaved)
  return (
    <article className="group/course grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 border-t border-line py-4 sm:grid-cols-[88px_minmax(0,1fr)_auto]">
      <CourseCover course={course} size="sm" glyph={false} title={false} />
      <div className="flex min-w-0 flex-col gap-1">
        <Link
          to={`/course/${course.slug}`}
          className="rounded-sm text-sm font-semibold text-ink outline-none hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
        >
          <h3 className="font-sans text-sm font-semibold tracking-normal">{course.title}</h3>
        </Link>
        <div className="flex flex-wrap gap-x-4">
          <button type="button" className={actionClass} onClick={() => moveToCart(course.id)}>
            Move to cart
          </button>
          <button type="button" className={actionClass} onClick={() => removeSaved(course.id)}>
            Remove
          </button>
        </div>
      </div>
      <PriceTag course={course} size="md" priceClassName="text-brand" className="col-start-2 sm:col-start-3" />
    </article>
  )
}

function EmptyCart() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease }}
      aria-labelledby="empty-title"
      className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center shadow-xs"
    >
      <span className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand" aria-hidden="true">
        <ShoppingCart className="size-7" />
      </span>
      <h2 id="empty-title" className="font-display text-[22px] font-semibold">
        Your cart is empty
      </h2>
      <p className="text-ink-2">Keep exploring to find a course you’ll love.</p>
      <Button asChild className="mt-2">
        <Link to="/courses">Browse courses</Link>
      </Button>
    </motion.section>
  )
}

/** 4 courses not in the cart, saved list or library; cart categories first, then most popular. */
function MightLike() {
  const items = useCart((s) => s.items)
  const savedIds = useCart((s) => s.saved)
  const owned = useProgress((s) => s.owned)
  const picks = useMemo(() => {
    const skip = new Set([...items, ...savedIds, ...owned.map((o) => o.courseId)])
    const cats = new Set(items.map((id) => courseById(id)?.category))
    return courses
      .filter((c) => !skip.has(c.id))
      .sort((a, b) => Number(cats.has(b.category)) - Number(cats.has(a.category)) || b.students - a.students)
      .slice(0, 4)
  }, [items, savedIds, owned])

  if (picks.length === 0) return null
  return (
    <section aria-labelledby="like-title" className="mt-16 flex flex-col gap-5">
      <h2 id="like-title" className="text-h2">
        You might also like
      </h2>
      <motion.ul
        variants={stagger(0.05)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
      >
        {picks.map((c) => (
          <motion.li key={c.id} variants={rise} className="grid">
            <CourseCard course={c} />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
