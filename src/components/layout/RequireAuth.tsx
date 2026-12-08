import { Navigate, Outlet, useLocation } from "react-router-dom"
import { authHref } from "@/lib/links"
import { useSession } from "@/store/session"

/** Layout route for signed-in pages: signed-out visitors go to /login?next=<this page>. */
export function RequireAuth() {
  const signedIn = useSession((s) => s.signedIn)
  const { pathname, search } = useLocation()
  if (!signedIn) return <Navigate to={authHref("login", pathname + search)} replace />
  return <Outlet />
}
