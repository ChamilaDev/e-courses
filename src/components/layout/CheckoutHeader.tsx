import { ArrowLeft, Lock } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Logo } from "./Logo"

/** Minimal checkout header: logo, "Secure checkout", Back to cart (reference/Checkout.dc.html). */
export function CheckoutHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="wrap flex h-[72px] items-center gap-3 sm:gap-5">
        <Logo />
        <span className="ml-1 flex items-center gap-1.5 text-sm text-ink-2 sm:ml-3">
          <Lock className="size-4" aria-hidden="true" />
          Secure checkout
        </span>
        <span className="grow" />
        <Button asChild variant="ghost" size="sm">
          <Link to="/cart">
            <ArrowLeft className="size-4 sm:hidden" aria-hidden="true" />
            <span className="max-sm:sr-only">Back to cart</span>
          </Link>
        </Button>
      </div>
    </header>
  )
}
