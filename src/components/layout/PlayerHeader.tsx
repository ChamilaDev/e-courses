import { useState } from "react"
import { Star } from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { Course } from "@/data/courses"
import { cn } from "@/lib/utils"
import { useCourseProgress } from "@/store/progress"
import { Logo } from "./Logo"

const R = 15
const C = 2 * Math.PI * R

/** Deep player header: logo, course title, Leave a rating, progress ring "37 of 312 complete", Exit (reference/Player.dc.html). */
export function PlayerHeader({ course }: { course: Course | undefined }) {
  const progress = useCourseProgress(course?.id ?? "")
  const total = course?.lectures ?? 0
  const done = Math.round((progress / 100) * total)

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
        {course && <RateCourse course={course} />}
        {course && (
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

function RateCourse({ course }: { course: Course }) {
  const [open, setOpen] = useState(false)
  const [stars, setStars] = useState(0)
  const [hover, setHover] = useState(0)
  const labels = ["Awful", "Poor", "Average", "Good", "Amazing"]
  const shown = hover || stars

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        setHover(0)
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="hidden h-[38px] text-deep-text hover:bg-deep-2 hover:text-white focus-visible:outline-white aria-expanded:bg-deep-2 aria-expanded:text-white lg:inline-flex">
          <Star className="size-[15px]" fill="currentColor" strokeWidth={0} />
          Leave a rating
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>How would you rate this course?</DialogTitle>
          <DialogDescription>{course.title}</DialogDescription>
        </DialogHeader>
        <div role="radiogroup" aria-label="Rating" className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={stars === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}, ${labels[n - 1]}`}
              onClick={() => setStars(n)}
              onMouseEnter={() => setHover(n)}
              className="cursor-pointer rounded-md p-1 outline-none focus-visible:outline-2 focus-visible:outline-brand"
            >
              <Star
                className={cn("size-9 transition-transform duration-200", n <= shown ? "text-star" : "text-line-2", n === hover && "scale-110")}
                fill="currentColor"
                strokeWidth={0}
              />
            </button>
          ))}
          <span className="ml-3 text-sm font-semibold text-ink-2" aria-live="polite">
            {shown ? labels[shown - 1] : "Select a rating"}
          </span>
        </div>
        <DialogFooter>
          <Button
            disabled={!stars}
            onClick={() => {
              setOpen(false)
              toast.success("Thanks for your rating", { description: `You gave ${course.title} ${stars} star${stars > 1 ? "s" : ""}.` })
            }}
          >
            Submit rating
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
