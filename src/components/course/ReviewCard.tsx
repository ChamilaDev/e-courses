import { useState } from "react"
import { Avatar } from "@/components/ui/avatar"
import type { Review } from "@/data/courses"
import { cn } from "@/lib/utils"
import { Stars } from "./Stars"

/** Review with avatar, stars, date and a Helpful? Yes/No toggle (one choice, click again to undo). */
export function ReviewCard({ review }: { review: Review }) {
  const [vote, setVote] = useState<"yes" | "no" | null>(null)
  const chip = (v: "yes" | "no", label: string) => (
    <button
      type="button"
      aria-pressed={vote === v}
      onClick={() => setVote(vote === v ? null : v)}
      className={cn(
        "inline-flex h-7 cursor-pointer items-center rounded-full border border-line-2 bg-surface px-2.5 text-[12.5px] font-medium text-ink-2 transition-colors outline-none hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        "aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
      )}
    >
      {label}
    </button>
  )

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-[22px] shadow-xs">
      <div className="flex items-center gap-3">
        <Avatar initials={review.initials} bg={review.bg} fg={review.fg} size={42} />
        <div className="flex flex-col">
          <h3 className="font-sans text-sm font-bold tracking-normal">{review.name}</h3>
          <span className="flex items-center gap-1.5 text-[12.5px] text-ink-3">
            <span role="img" aria-label={`${review.rating} out of 5 stars`}>
              <Stars value={review.rating} size={13} />
            </span>
            {review.when}
          </span>
        </div>
      </div>
      <p className="text-sm text-ink-2">{review.text}</p>
      <div className="flex items-center gap-2 text-[12.5px] text-ink-3" role="group" aria-label={`Was ${review.name}’s review helpful?`}>
        <span aria-hidden="true">Helpful?</span>
        {chip("yes", "Yes")}
        {chip("no", "No")}
        {vote && <span className="ml-1 text-green">Thanks for the feedback</span>}
      </div>
    </article>
  )
}
