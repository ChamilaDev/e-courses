import { motion } from "motion/react"
import { ratingDistribution, type Course } from "@/data/courses"
import { ease, inView } from "@/lib/motion"
import { formatRating } from "@/lib/utils"
import { Stars } from "./Stars"

/** Big rating + 5→1 star distribution; bars grow from the left, staggered, when scrolled into view. */
export function RatingBreakdown({ course }: { course: Course }) {
  return (
    <div className="grid items-center gap-7 rounded-xl border border-line bg-surface p-6 shadow-xs sm:grid-cols-[180px_minmax(0,1fr)]">
      <div className="flex flex-col items-center gap-1.5">
        <span className="font-display text-[56px] leading-none font-semibold text-amber">{formatRating(course.rating)}</span>
        <Stars value={course.rating} size={18} />
        <span className="text-sm text-ink-3">Course rating</span>
      </div>
      <ul className="flex flex-col gap-2" aria-label="Rating distribution">
        {ratingDistribution.map((d, i) => (
          <li key={d.stars} className="flex items-center gap-3 text-sm">
            <span aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-full bg-hover">
              <motion.span
                className="block h-full origin-left rounded-full bg-ink-4"
                style={{ width: `${d.pct}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={inView}
                transition={{ duration: 1.2, ease, delay: 0.1 * i }}
              />
            </span>
            <span className="w-16 text-ink-2">
              {d.stars} {d.stars === 1 ? "star" : "stars"}
            </span>
            <span className="w-9 text-right text-ink-3 tabular-nums">{d.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
