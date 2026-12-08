import { compact } from "@/data/courses"
import { cn, formatRating } from "@/lib/utils"
import { Stars } from "./Stars"

type RatingProps = {
  value: number
  count?: number
  /** "(12,480)" by default; "ratings" gives "(12,480 ratings)" */
  countLabel?: "bare" | "ratings"
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizes = {
  sm: { num: "text-sm", star: 14, count: "text-[12.5px]" },
  md: { num: "text-[15px]", star: 16, count: "text-sm" },
  lg: { num: "text-base", star: 18, count: "text-[15px]" },
}

/** Rating number in amber bold, stars in text-star, count in ink-3. Read as one phrase by screen readers. */
export function Rating({ value, count, countLabel = "bare", size = "sm", className }: RatingProps) {
  const s = sizes[size]
  const label = `Rated ${formatRating(value)} out of 5${count !== undefined ? `, ${compact(count)} ratings` : ""}`
  return (
    <span role="img" aria-label={label} className={cn("inline-flex items-center gap-1.5", className)}>
      <span className={cn("font-bold text-amber", s.num)}>{formatRating(value)}</span>
      <Stars value={value} size={s.star} />
      {count !== undefined && (
        <span className={cn("text-ink-3", s.count)}>
          ({compact(count)}
          {countLabel === "ratings" ? " ratings" : ""})
        </span>
      )}
    </span>
  )
}
