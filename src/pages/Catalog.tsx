import { useMemo, useRef } from "react"
import { ChevronRight } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { ActiveChips, type ActiveChip } from "@/components/catalog/ActiveChips"
import { CatalogResults } from "@/components/catalog/CatalogResults"
import { EmptyResults } from "@/components/catalog/EmptyResults"
import { FilterSheet } from "@/components/catalog/FilterSheet"
import { FilterSidebar } from "@/components/catalog/FilterSidebar"
import { Pagination } from "@/components/catalog/Pagination"
import { SortSelect } from "@/components/catalog/SortSelect"
import { ViewToggle } from "@/components/catalog/ViewToggle"
import { Chip } from "@/components/ui/chip"
import { categories, courses } from "@/data/courses"
import { useCatalogFilters } from "@/hooks/useCatalogFilters"
import { activeChips, applyFilters } from "@/lib/catalog-filters"
import { rise } from "@/lib/motion"

const PAGE_SIZE = 9

/** Catalog (PAGES.md → Catalog, reference/Catalog.dc.html). All state is in the URL. */
export default function Catalog() {
  const catalog = useCatalogFilters()
  const { filters, view, page, set, remove, clearAll, setView, setPage } = catalog
  const resultsRef = useRef<HTMLDivElement>(null)

  const results = useMemo(() => applyFilters(courses, filters), [filters])
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const category = categories.find((c) => c.filter === filters.category)
  const q = filters.q.trim()
  const title = q ? `Results for “${q}”` : (category?.name ?? "All courses")

  const chips: ActiveChip[] = [
    ...(q ? [{ id: "q", label: `“${q}”`, onRemove: () => set({ q: "" }) }] : []),
    ...activeChips(filters).map((c) => ({
      id: `${c.key}-${c.value ?? ""}`,
      label: c.key === "category" ? (categories.find((x) => x.filter === c.label)?.name ?? c.label) : c.label,
      onRemove: () => remove(c.key, c.value),
    })),
  ]
  // the topic chips already show the category, so it doesn't count toward "Filters · n"
  const sidebarCount = chips.filter((c) => c.id !== "q" && !c.id.startsWith("category")).length

  const goToPage = (n: number) => {
    setPage(n)
    resultsRef.current?.scrollIntoView({ block: "start" })
  }

  return (
    <main>
      <title>{`${title} · Lumio`}</title>
      <section className="pt-7">
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-3">
              <li>
                <Link to="/" className="rounded-sm text-brand outline-none hover:underline focus-visible:outline-2 focus-visible:outline-brand">
                  Home
                </Link>
              </li>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              {category || q ? (
                <li>
                  <Link to="/courses" className="rounded-sm text-brand outline-none hover:underline focus-visible:outline-2 focus-visible:outline-brand">
                    All courses
                  </Link>
                </li>
              ) : (
                <li aria-current="page">All courses</li>
              )}
              {(category || q) && (
                <>
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                  <li aria-current="page">{q ? "Search" : category?.name}</li>
                </>
              )}
            </ol>
          </nav>

          <div className="mt-[18px] flex flex-col gap-1.5">
            <motion.h1 initial="hidden" animate="show" variants={rise} custom={0.06} className="text-h1">
              {title}
            </motion.h1>
            <motion.p initial="hidden" animate="show" variants={rise} custom={0.14} className="text-ink-2">
              Learn from 820+ instructors. Every course has free preview lessons and a 30-day refund.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={rise}
            custom={0.22}
            role="group"
            aria-label="Topics"
            className="-mx-[18px] mt-[22px] flex gap-2 overflow-x-auto px-[18px] pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            <Chip active={!filters.category} onClick={() => set({ category: null })}>
              All
            </Chip>
            {categories.map((c) => (
              <Chip key={c.filter} active={filters.category === c.filter} onClick={() => set({ category: c.filter })}>
                {c.filter}
              </Chip>
            ))}
          </motion.div>
        </div>
      </section>

      <section aria-label="Courses" className="pt-7 pb-24">
        <div className="wrap flex items-start gap-9">
          <FilterSidebar catalog={catalog} activeCount={sidebarCount} />

          <div ref={resultsRef} className="flex min-w-0 flex-1 scroll-mt-6 flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
              <p className="text-ink-2" aria-live="polite">
                <b className="font-bold text-ink">
                  {results.length} {results.length === 1 ? "result" : "results"}
                </b>{" "}
                {category ? `in ${category.name}` : "across every category"}
              </p>
              <div className="flex items-center gap-2.5">
                <FilterSheet catalog={catalog} activeCount={sidebarCount} resultCount={results.length} />
                <SortSelect value={filters.sort} onChange={(sort) => set({ sort })} />
                <ViewToggle value={view} onChange={setView} />
              </div>
            </div>

            <ActiveChips chips={chips} onClearAll={clearAll} />

            {visible.length > 0 ? (
              <>
                <CatalogResults courses={visible} view={view} />
                <Pagination page={current} totalPages={totalPages} onChange={goToPage} />
              </>
            ) : (
              <EmptyResults query={q} onClearAll={clearAll} />
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
