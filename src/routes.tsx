import type { ComponentType } from "react"
import { createBrowserRouter } from "react-router-dom"
import { CheckoutLayout, PlayerLayout, RootLayout, SiteLayout } from "@/components/layout/Layouts"

/** Lazy-load a page's default export so each route ships as its own chunk. */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default })

/** Every route from PAGES.md, grouped by layout. */
export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: () => null,
    children: [
      {
        Component: SiteLayout,
        children: [
          { path: "/", lazy: page(() => import("@/pages/Home")) },
          { path: "/courses", lazy: page(() => import("@/pages/Catalog")) },
          { path: "/course/:slug", lazy: page(() => import("@/pages/CourseDetail")) },
          { path: "/cart", lazy: page(() => import("@/pages/Cart")) },
          { path: "/my-learning", lazy: page(() => import("@/pages/MyLearning")) },
          { path: "/instructor/:id", lazy: page(() => import("@/pages/InstructorProfile")) },
          // temporary design kit, remove before launch
          { path: "/kit", lazy: page(() => import("@/pages/Kit")) },
          { path: "*", lazy: page(() => import("@/pages/NotFound")) },
        ],
      },
      { Component: CheckoutLayout, children: [{ path: "/checkout", lazy: page(() => import("@/pages/Checkout")) }] },
      { Component: PlayerLayout, children: [{ path: "/learn/:slug", lazy: page(() => import("@/pages/Player")) }] },
      // sign in / sign up: no header or footer
      { path: "/login", lazy: page(() => import("@/pages/SignIn").then((m) => ({ default: () => <m.default mode="login" /> }))) },
      { path: "/signup", lazy: page(() => import("@/pages/SignIn").then((m) => ({ default: () => <m.default mode="signup" /> }))) },
    ],
  },
])
