import { useEffect } from "react"
import type { Course } from "@/data/courses"
import { useIsOwned } from "@/store/progress"
import { CartAction } from "./PurchaseCard"
import { PriceTag } from "./PriceTag"

/** Below 1024px: fixed bottom bar with price + the cart action. Pads the body so the footer isn't covered. */
export function MobilePurchaseBar({ course }: { course: Course }) {
  const owned = useIsOwned(course.id)

  useEffect(() => {
    document.body.classList.add("max-lg:pb-[84px]")
    return () => document.body.classList.remove("max-lg:pb-[84px]")
  }, [])

  return (
    <div
      role="region"
      aria-label="Purchase"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 shadow-pop backdrop-blur lg:hidden"
    >
      <div className="wrap flex h-[84px] items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] text-ink-3">{course.title}</p>
          {owned ? <p className="font-semibold">You own this course</p> : <PriceTag course={course} size="lg" />}
        </div>
        <CartAction course={course} className="w-[200px] max-sm:w-[170px] [&_a]:h-12 [&_a]:text-sm [&_button]:h-12 [&_button]:text-sm" />
      </div>
    </div>
  )
}
