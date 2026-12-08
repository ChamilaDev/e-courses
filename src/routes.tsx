import type { ComponentType } from "react"
import { createBrowserRouter } from "react-router-dom"

/** Lazy-load a page's default export so each route ships as its own chunk. */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default })

/** Every route from PAGES.md. Layouts (site header/footer, checkout and player headers) are added when the pages are built. */
export const router = createBrowserRouter([
  { path: "/", lazy: page(() => import("@/pages/Home")) },
  { path: "/courses", lazy: page(() => import("@/pages/Catalog")) },
  { path: "/course/:slug", lazy: page(() => import("@/pages/CourseDetail")) },
  { path: "/cart", lazy: page(() => import("@/pages/Cart")) },
  { path: "/checkout", lazy: page(() => import("@/pages/Checkout")) },
  { path: "/my-learning", lazy: page(() => import("@/pages/MyLearning")) },
  { path: "/learn/:slug", lazy: page(() => import("@/pages/Player")) },
  { path: "/instructor/:id", lazy: page(() => import("@/pages/InstructorProfile")) },
  { path: "/login", lazy: page(() => import("@/pages/SignIn").then((m) => ({ default: () => <m.default mode="login" /> }))) },
  { path: "/signup", lazy: page(() => import("@/pages/SignIn").then((m) => ({ default: () => <m.default mode="signup" /> }))) },
  // temporary design kit, remove before launch
  { path: "/kit", lazy: page(() => import("@/pages/Kit")) },
  { path: "*", lazy: page(() => import("@/pages/NotFound")) },
])
