import { useId, type ReactNode } from "react"
import { Compass, SlidersHorizontal } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { Stars } from "@/components/course/Stars"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { courses, type Level } from "@/data/courses"
import type { useCatalogFilters } from "@/hooks/useCatalogFilters"
import { fadeIn } from "@/lib/motion"
import { baseResults, bucketOf, durationLabel, type DurationBucket, type Filters } from "@/lib/catalog-filters"
import { cn } from "@/lib/utils"

type Catalog = ReturnType<typeof useCatalogFilters>

const ratingOptions: NonNullable<Filters["rating"]>[] = [4.5, 4, 3.5]
const durations = Object.keys(durationLabel) as DurationBucket[]
const levels: Level[] = ["Beginner", "Intermediate", "All levels"]
/** Shown in the UI; the demo data has no feature flags, so they don't narrow results */
const featureOptions = ["Subtitles", "Quizzes", "Coding exercises", "Downloadable resources"]

/** The filter groups with facet counts from baseResults() (category + search, before the sidebar facets). */
export function FilterPanel({ catalog, className }: { catalog: Catalog; className?: string }) {
  const { filters, set, toggle } = catalog
  const base = baseResults(courses, filters)
  const id = useId()

  return (
    <div className={cn("flex flex-col", className)}>
      <FilterGroup title="Rating">
        <RadioGroup
          aria-label="Rating"
          value={filters.rating ? String(filters.rating) : ""}
          onValueChange={(v) => set({ rating: Number(v) as Filters["rating"] })}
          className="gap-0"
        >
          {ratingOptions.map((r) => (
            <Option
              key={r}
              htmlFor={`${id}-rating-${r}`}
              count={base.filter((c) => c.rating >= r).length}
              control={
                <RadioGroupItem
                  id={`${id}-rating-${r}`}
                  value={String(r)}
                  // clicking the selected rating again clears it
                  onClick={() => filters.rating === r && set({ rating: null })}
                />
              }
            >
              <Stars value={r} />
              <span>{r.toFixed(1)} &amp; up</span>
            </Option>
          ))}
        </RadioGroup>
      </FilterGroup>

      <FilterGroup title="Video duration">
        {durations.map((d) => (
          <Option
            key={d}
            htmlFor={`${id}-dur-${d}`}
            count={base.filter((c) => bucketOf(c.hours) === d).length}
            control={<Checkbox id={`${id}-dur-${d}`} checked={filters.duration.includes(d)} onCheckedChange={() => toggle("duration", d)} />}
          >
            {durationLabel[d]}
          </Option>
        ))}
      </FilterGroup>

      <FilterGroup title="Level">
        {levels.map((l) => (
          <Option
            key={l}
            htmlFor={`${id}-lvl-${l}`}
            count={base.filter((c) => c.level === l).length}
            control={<Checkbox id={`${id}-lvl-${l}`} checked={filters.level.includes(l)} onCheckedChange={() => toggle("level", l)} />}
          >
            {l}
          </Option>
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {(["paid", "free"] as const).map((p) => (
          <Option
            key={p}
            htmlFor={`${id}-price-${p}`}
            count={p === "paid" ? base.length : 0}
            control={<Checkbox id={`${id}-price-${p}`} checked={filters.price.includes(p)} onCheckedChange={() => toggle("price", p)} />}
          >
            {p === "paid" ? "Paid" : "Free"}
          </Option>
        ))}
      </FilterGroup>

      <FilterGroup title="Features" last>
        {featureOptions.map((f) => (
          <Option
            key={f}
            htmlFor={`${id}-feat-${f}`}
            control={<Checkbox id={`${id}-feat-${f}`} checked={filters.features.includes(f)} onCheckedChange={() => toggle("features", f)} />}
          >
            {f}
          </Option>
        ))}
      </FilterGroup>
    </div>
  )
}

function FilterGroup({ title, last = false, children }: { title: string; last?: boolean; children: ReactNode }) {
  return (
    <fieldset className={cn("flex flex-col py-[18px]", !last && "border-b border-line")}>
      <legend className="sr-only">{title}</legend>
      <p aria-hidden="true" className="mb-2 text-sm font-bold text-ink">
        {title}
      </p>
      {children}
    </fieldset>
  )
}

function Option({ htmlFor, control, count, children }: { htmlFor: string; control: ReactNode; count?: number; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 py-1.5">
      {control}
      <Label htmlFor={htmlFor} className="flex-1 cursor-pointer gap-2 text-[14.5px] font-normal text-ink-2">
        {children}
        {count !== undefined && (
          <span className="ml-auto text-[12.5px] text-ink-3">
            {count}
            <span className="sr-only"> courses</span>
          </span>
        )}
      </Label>
    </div>
  )
}

/** Desktop sidebar (1024px and up): heading + Clear all, the filter groups, and the "Not sure what to pick?" card. */
export function FilterSidebar({ catalog, activeCount }: { catalog: Catalog; activeCount: number }) {
  return (
    <motion.aside
      initial="hidden"
      animate="show"
      variants={fadeIn}
      custom={0.22}
      aria-label="Filters"
      className="hidden w-[270px] shrink-0 flex-col lg:flex"
    >
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold">
          <SlidersHorizontal className="size-[18px]" aria-hidden="true" />
          Filters
        </h2>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" className="h-8 px-2.5" onClick={catalog.clearAll}>
            Clear all
          </Button>
        )}
      </div>
      <FilterPanel catalog={catalog} />
      <PathCard />
    </motion.aside>
  )
}

export function PathCard() {
  return (
    <div className="mt-2 flex flex-col gap-2.5 rounded-xl border border-brand-line bg-brand-soft p-5">
      <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-surface text-brand">
        <Compass className="size-5" />
      </span>
      <p className="font-display text-base font-semibold">Not sure what to pick?</p>
      <p className="text-sm text-ink-2">Answer 4 quick questions and we’ll suggest a path.</p>
      <Button asChild size="sm" className="self-start">
        <Link to="/#paths">Find my path</Link>
      </Button>
    </div>
  )
}
