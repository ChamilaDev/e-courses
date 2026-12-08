import { Link } from "react-router-dom"
import { categories, compact } from "@/data/courses"
import { categoryHref } from "@/lib/links"
import { cn } from "@/lib/utils"

type CategoryLinksProps = {
  /** grid: 2-column mega menu; list: compact single column (mobile menu) */
  layout?: "grid" | "list"
  onNavigate?: () => void
  className?: string
}

/** The 8 categories as glyph tile + name + course count, each linking to the filtered catalog. */
export function CategoryLinks({ layout = "grid", onNavigate, className }: CategoryLinksProps) {
  return (
    <ul className={cn(layout === "grid" ? "grid grid-cols-2 gap-1" : "flex flex-col", className)}>
      {categories.map((c) => (
        <li key={c.filter}>
          <Link
            to={categoryHref(c.filter)}
            onClick={onNavigate}
            className={cn(
              "group/cat flex items-center gap-3 rounded-lg outline-none transition-colors hover:bg-sunken focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand",
              layout === "grid" ? "p-2.5" : "px-2 py-2"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid shrink-0 place-items-center rounded-[10px] font-display font-bold transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/cat:scale-106 group-hover/cat:-rotate-8",
                layout === "grid" ? "size-11 text-sm" : "size-9 text-[13px]"
              )}
              style={{ backgroundColor: c.bg, color: c.fg }}
            >
              {c.glyph}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-[15px] leading-tight font-semibold text-ink transition-colors group-hover/cat:text-brand">
                {c.name}
              </span>
              <span className="text-[12.5px] text-ink-3">{compact(c.count)} courses</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
