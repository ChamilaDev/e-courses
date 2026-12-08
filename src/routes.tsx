import type { ComponentType } from "react"
import { createBrowserRouter } from "react-router-dom"
import { CheckoutLayout, EmptyRoute, PlayerLayout, RootLayout, SiteLayout } from "@/components/layout/Layouts"
import { RequireAuth } from "@/components/layout/RequireAuth"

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
          { Component: RequireAuth, children: [{ path: "/my-learning", lazy: page(() => import("@/pages/MyLearning")) }] },
          { path: "/instructor/:id", lazy: page(() => import("@/pages/InstructorProfile")) },
          // temporary design kit, remove before launch
          { path: "/kit", lazy: page(() => import("@/pages/Kit")) },
          { path: "*", lazy: page(() => import("@/pages/NotFound")) },
        ],
      },
      // signed-in only: signed-out visitors are sent to /login?next=…
      {
        Component: RequireAuth,
        children: [
          { Component: CheckoutLayout, children: [{ path: "/checkout", lazy: page(() => import("@/pages/Checkout")) }] },
          { Component: PlayerLayout, children: [{ path: "/learn/:slug", lazy: page(() => import("@/pages/Player")) }] },
        ],
      },
      // sign in / sign up: one component (no header or footer) that stays mounted when the switch changes the URL
      { lazy: page(() => import("@/pages/SignIn")), children: [{ path: "/login", Component: EmptyRoute }, { path: "/signup", Component: EmptyRoute }] },
    ],
  },
])
