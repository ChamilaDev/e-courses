import { Link, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { authHref } from "@/lib/links"
import { cn } from "@/lib/utils"

/** "Log in" and "Sign up"; both carry ?next= so sign-in returns to the current page. */
export function LoginButtons({ onNavigate, block = false }: { onNavigate?: () => void; block?: boolean }) {
  const { pathname, search } = useLocation()
  const here = pathname + search
  return (
    <>
      <Button asChild variant="secondary" size="sm" className={cn(block && "flex-1")}>
        <Link to={authHref("login", here)} onClick={onNavigate}>
          Log in
        </Link>
      </Button>
      <Button asChild size="sm" className={cn(block && "flex-1")}>
        <Link to={authHref("signup", here)} onClick={onNavigate}>
          Sign up
        </Link>
      </Button>
    </>
  )
}
