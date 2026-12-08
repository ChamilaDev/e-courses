import { Star } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { RateCourseDialog } from "@/components/course/RateCourseDialog"
import type { Course } from "@/data/courses"
import { completedCount, useCourseProgress, useIsOwned } from "@/store/progress"
import { Logo } from "./Logo"

const R = 15
const C = 2 * Math.PI * R

/** Deep player header: logo, course title, Leave a rating, progress ring "37 of 312 complete", Exit (reference/Player.dc.html). */
export function PlayerHeader({ course }: { course: Course | undefined }) {
  const progress = useCourseProgress(course?.id ?? "")
  const owned = useIsOwned(course?.id ?? "")
  const total = course?.lectures ?? 0
  const done = completedCount(progress, total)

  return (
    <header className="bg-deep text-white">
      <div className="flex h-16 items-center gap-3 px-[18px] sm:gap-[18px] sm:px-6">
        <Logo tone="inverse" size="sm" />
        {course && (
          <>
            <span aria-hidden="true" className="hidden h-[26px] w-px bg-deep-line sm:block" />
            <Link
              to={`/course/${course.slug}`}
              className="hidden min-w-0 truncate rounded-sm text-sm font-semibold text-deep-text outline-none hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:block"
            >
              {course.title}
            </Link>
          </>
        )}
        <span className="grow" />
        {course && owned && (
          <RateCourseDialog
            course={course}
            trigger={
              <Button
                variant="ghost"
                size="sm"
                className="hidden h-[38px] text-deep-text hover:bg-deep-2 hover:text-white focus-visible:outline-white aria-expanded:bg-deep-2 aria-expanded:text-white lg:inline-flex"
              >
                <Star className="size-[15px]" fill="currentColor" strokeWidth={0} />
                Leave a rating
              </Button>
            }
          />
        )}
        {course && owned && (
          <div className="flex items-center gap-2.5 text-deep-text">
            <svg viewBox="0 0 36 36" width="34" height="34" className="-rotate-90" role="img" aria-label={`${done} of ${total} lectures complete`}>
              <circle cx="18" cy="18" r={R} fill="none" strokeWidth="4" className="stroke-deep-line" />
              <circle
                cx="18"
                cy="18"
                r={R}
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                className="stroke-brand-on-deep"
                strokeDasharray={`${((C * progress) / 100).toFixed(1)} ${C.toFixed(1)}`}
              />
            </svg>
            <div aria-hidden="true" className="hidden flex-col leading-tight md:flex">
              <b className="text-[12.5px] font-bold text-white">Your progress</b>
              <span className="text-[12.5px] text-deep-ink">
                {done} of {total} complete
              </span>
            </div>
          </div>
        )}
        <Button asChild variant="secondary" size="sm" className="h-[38px] border-deep-line-2 bg-transparent text-white hover:border-deep-ink hover:bg-deep-2 focus-visible:outline-white">
          <Link to="/my-learning">Exit</Link>
        </Button>
      </div>
    </header>
  )
}
