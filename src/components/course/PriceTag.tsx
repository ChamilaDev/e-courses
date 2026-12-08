import { percentOff, usd, type Course } from "@/data/courses"
import { cn } from "@/lib/utils"
import { Tag } from "./Badge"

type PriceTagProps = {
  course: Course
  size?: "sm" | "md" | "lg" | "xl"
  /** Show the "83% off" tag */
  showOff?: boolean
  /** Stack price over original (row and cart price columns) */
  stacked?: boolean
  priceClassName?: string
  className?: string
}

const sizes = {
  sm: "text-[17px]",
  md: "text-lg",
  lg: "text-[19px]",
  xl: "text-[32px] leading-none",
}

/** Price in Poppins 600, struck-through original in ink-3, optional % off tag. */
export function PriceTag({ course, size = "sm", showOff = false, stacked = false, priceClassName, className }: PriceTagProps) {
  const off = percentOff(course)
  return (
    <span className={cn("inline-flex gap-2", stacked ? "flex-col items-end gap-1" : "items-center", className)}>
      <span className={cn("font-display font-semibold tracking-[-0.01em] text-ink", sizes[size], priceClassName)}>
        <span className="sr-only">Price </span>
        {usd(course.price)}
      </span>
      {course.originalPrice > course.price && (
        <s className={cn("text-sm text-ink-3", size === "xl" && "text-base")}>
          <span className="sr-only">Original price </span>
          {usd(course.originalPrice)}
        </s>
      )}
      {showOff && off > 0 && <Tag tone="off">{off}% off</Tag>}
    </span>
  )
}
