import { Outlet, useParams } from "react-router-dom"
import { courseBySlug } from "@/data/courses"
import { CheckoutHeader } from "./CheckoutHeader"
import { PlayerHeader } from "./PlayerHeader"
import { ScrollToTop } from "./ScrollToTop"
import { SiteFooter } from "./SiteFooter"
import { SiteHeader } from "./SiteHeader"

/** Wraps every route: scroll handling. */
export function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  )
}

/** Header + page + footer. The skip link in the header targets #main. */
export function SiteLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <div id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </div>
      <SiteFooter />
    </div>
  )
}

/** Checkout: own header, no footer. */
export function CheckoutLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <CheckoutHeader />
      <div id="main" className="flex-1">
        <Outlet />
      </div>
    </div>
  )
}

/** Player: deep header with the course's progress, no footer. */
export function PlayerLayout() {
  const { slug = "" } = useParams()
  return (
    <div className="flex min-h-svh flex-col">
      <PlayerHeader course={courseBySlug(slug)} />
      <div id="main" className="flex-1">
        <Outlet />
      </div>
    </div>
  )
}

/** Leaf route whose parent renders the page (sign in / sign up share one mounted component) */
export function EmptyRoute() {
  return null
}
