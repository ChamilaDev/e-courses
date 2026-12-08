import type { Category } from "@/data/courses"
import { emptyFilters, toParams } from "@/lib/catalog-filters"

/** /courses?category=… for a category tile or footer link */
export const categoryHref = (category: Category) => `/courses?${toParams({ ...emptyFilters, category }).toString()}`
