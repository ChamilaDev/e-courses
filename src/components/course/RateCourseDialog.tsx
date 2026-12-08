import { useState, type ReactElement } from "react"
import { Star } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { Course } from "@/data/courses"
import { cn } from "@/lib/utils"

/** 1–5 star rating dialog; `trigger` is the button that opens it (player header, progress cards). */
export function RateCourseDialog({ course, trigger }: { course: Course; trigger: ReactElement }) {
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
      <DialogTrigger asChild>{trigger}</DialogTrigger>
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
