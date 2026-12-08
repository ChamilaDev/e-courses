import type { Category } from "@/data/courses"
import { emptyFilters, toParams } from "@/lib/catalog-filters"

/** /courses?category=… for a category tile or footer link */
export const categoryHref = (category: Category) => `/courses?${toParams({ ...emptyFilters, category }).toString()}`

/** Only same-site paths are allowed as a post-sign-in destination ("/x", never "//host" or "https://…"). */
export function safeNext(next: string | null): string | null {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null
}

/** /login or /signup, remembering where to return to (skipped for the home page). */
export function authHref(mode: "login" | "signup", next?: string): string {
  return next && next !== "/" ? `/${mode}?next=${encodeURIComponent(next)}` : `/${mode}`
}
