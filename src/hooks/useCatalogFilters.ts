import { useCallback, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import { emptyFilters, parseFilters, toParams, type Filters } from "@/lib/catalog-filters"

export type CatalogView = "grid" | "list"

type ListKey = "duration" | "level" | "price" | "features"

/**
 * Catalog state lives in the URL (parseFilters / toParams), plus `view=list` and `page=n`.
 * Every change pushes a history entry, so Back undoes it and links can be shared.
 * Changing a filter resets the page; changing the view keeps it.
 */
export function useCatalogFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(params), [params])
  const view: CatalogView = params.get("view") === "list" ? "list" : "grid"
  const page = Math.max(1, Number(params.get("page")) || 1)

  const write = useCallback(
    (next: Filters, opts: { view?: CatalogView; page?: number } = {}) => {
      const p = toParams(next)
      const v = opts.view ?? view
      if (v === "list") p.set("view", "list")
      if (opts.page && opts.page > 1) p.set("page", String(opts.page))
      setParams(p, { preventScrollReset: true })
    },
    [setParams, view]
  )

  const set = useCallback((patch: Partial<Filters>) => write({ ...filters, ...patch }), [filters, write])

  const toggle = useCallback(
    (key: ListKey, value: string) => {
      const list = filters[key] as string[]
      const next = list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
      write({ ...filters, [key]: next } as Filters)
    },
    [filters, write]
  )

  /** Remove one active chip (list keys remove one value; others reset) */
  const remove = useCallback(
    (key: keyof Filters, value?: string) => {
      if (value !== undefined && Array.isArray(filters[key])) toggle(key as ListKey, value)
      else set({ [key]: emptyFilters[key] } as Partial<Filters>)
    },
    [filters, set, toggle]
  )

  /** Clear every filter and the search; keep sort and view */
  const clearAll = useCallback(() => write({ ...emptyFilters, sort: filters.sort }), [filters.sort, write])

  const setView = useCallback((v: CatalogView) => write(filters, { view: v, page }), [filters, page, write])
  const setPage = useCallback((n: number) => write(filters, { page: n }), [filters, write])

  return { filters, view, page, set, toggle, remove, clearAll, setView, setPage }
}
