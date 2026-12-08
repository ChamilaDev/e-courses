import { ScrollRestoration } from "react-router-dom"

/**
 * New pages open at the top; Back/Forward restore the previous position; /#hash links scroll to the element.
 * Filter and tab changes that should keep the scroll position pass `preventScrollReset` to setSearchParams / Link.
 */
export function ScrollToTop() {
  return <ScrollRestoration />
}
