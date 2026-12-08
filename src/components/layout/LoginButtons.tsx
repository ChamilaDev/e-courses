import { Link, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** "Log in" and "Sign up"; both remember the current page so sign-in can return to it. */
export function LoginButtons({ onNavigate, block = false }: { onNavigate?: () => void; block?: boolean }) {
  const location = useLocation()
  const from = location.pathname + location.search
  return (
    <>
      <Button asChild variant="secondary" size="sm" className={cn(block && "flex-1")}>
        <Link to="/login" state={{ from }} onClick={onNavigate}>
          Log in
        </Link>
      </Button>
      <Button asChild size="sm" className={cn(block && "flex-1")}>
        <Link to="/signup" state={{ from }} onClick={onNavigate}>
          Sign up
        </Link>
      </Button>
    </>
  )
}
