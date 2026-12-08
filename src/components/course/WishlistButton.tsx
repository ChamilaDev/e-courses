import { Heart } from "lucide-react"
import { motion } from "motion/react"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { useIsWished, useWishlist } from "@/store/wishlist"

type WishlistButtonProps = {
  courseId: string
  courseTitle: string
  /**
   * overlay: 36px white circle on a cover; hidden until the card is hovered or focused, always shown once saved.
   * inline: 40px bordered square for toolbars and purchase cards.
   */
  variant?: "overlay" | "inline"
  className?: string
}

/** Heart toggle backed by the wishlist store. Fills red when saved. */
export function WishlistButton({ courseId, courseTitle, variant = "overlay", className }: WishlistButtonProps) {
  const saved = useIsWished(courseId)
  const toggle = useWishlist((s) => s.toggle)

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${courseTitle} to wishlist`}
      onClick={() => toggle(courseId)}
      className={cn(
        "grid cursor-pointer place-items-center outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        variant === "overlay" && [
          "size-9 rounded-full bg-white/92 text-ink shadow-xs",
          "transition-[opacity,transform] duration-300 ease-[cubic-bezier(.2,.8,.2,1)]",
          // hidden until hover/focus on pointer devices; always visible on touch and once saved
          "scale-85 opacity-0 group-hover/course:scale-100 group-hover/course:opacity-100 group-focus-within/course:scale-100 group-focus-within/course:opacity-100",
          "[@media(hover:none)]:scale-100 [@media(hover:none)]:opacity-100",
          "aria-pressed:scale-100 aria-pressed:opacity-100",
        ],
        variant === "inline" &&
          "size-10 rounded-md border border-line-2 bg-surface text-ink transition-colors hover:border-ink-4 hover:bg-bg",
        saved && "text-red",
        className
      )}
    >
      <motion.span
        key={saved ? "on" : "off"}
        initial={{ scale: saved ? 0.6 : 1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.35, ease }}
        className="grid place-items-center"
      >
        <Heart className="size-[18px]" fill={saved ? "currentColor" : "none"} />
      </motion.span>
    </button>
  )
}
