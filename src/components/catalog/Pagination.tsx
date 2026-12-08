import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

type PaginationProps = { page: number; totalPages: number; onChange: (page: number) => void }

/** Page numbers with first/last, a gap ellipsis, and prev/next. */
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const pages = pageList(page, totalPages)
  const base =
    "grid size-11 cursor-pointer place-items-center rounded-lg text-[15px] font-semibold text-ink-2 transition-colors outline-none hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-40"
  return (
    <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-1.5">
      <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)} className={cn(base, "border border-line-2")}>
        <ChevronLeft className="size-5" />
      </button>
      {pages.map((p, i) =>
        p === "gap" ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1.5 text-ink-3">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onChange(p)}
            className={cn(base, p === page && "bg-brand font-bold text-white hover:bg-brand-hover hover:text-white")}
          >
            {p}
          </button>
        )
      )}
      <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => onChange(page + 1)} className={cn(base, "border border-line-2")}>
        <ChevronRight className="size-5" />
      </button>
    </nav>
  )
}

/** 1 2 3 … 9 style list around the current page */
function pageList(page: number, total: number): (number | "gap")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  const set = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total))
  const sorted = [...set].sort((a, b) => a - b)
  const out: (number | "gap")[] = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1]! > 1) out.push("gap")
    out.push(p)
  })
  return out
}
