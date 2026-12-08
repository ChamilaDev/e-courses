import type { ReactNode } from "react"
import { LogOut, ShoppingCart, GraduationCap } from "lucide-react"
import { Link } from "react-router-dom"
import { Avatar } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { showAccountSettingsToast, useSignOut } from "@/hooks/useSignOut"
import { useCart } from "@/store/cart"
import { useSession } from "@/store/session"
import { accountLinks } from "./account"
import { CategoryLinks } from "./CategoryLinks"
import { Logo } from "./Logo"
import { SearchForm } from "./SearchForm"
import { LoginButtons } from "./LoginButtons"

type MobileMenuProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The menu button; becomes the Sheet trigger so focus returns to it on close */
  children: ReactNode
}

const rowClass =
  "flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] font-medium text-ink-2 outline-none transition-colors hover:bg-sunken hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"

/** Below 1024px: search, account links and categories in a right-hand Sheet. */
export function MobileMenu({ open, onOpenChange, children }: MobileMenuProps) {
  const { signedIn, user } = useSession()
  const cartCount = useCart((s) => s.items.length)
  const signOut = useSignOut()
  const close = () => onOpenChange(false)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent
        id="mobile-menu"
        side="right"
        className="w-[min(380px,90vw)] gap-0 overflow-y-auto outline-none sm:max-w-[380px]"
        // focus the panel, not the search box, so phones don't open the keyboard over the menu
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement | null)?.focus()
        }}
      >
        <SheetHeader className="border-b border-line pb-4">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Search, your account and course categories</SheetDescription>
          <Logo onClick={close} />
        </SheetHeader>

        <div className="flex flex-col gap-6 p-6 pt-5">
          {signedIn && user ? (
            <div className="flex items-center gap-3">
              <Avatar initials={user.initials} size={44} />
              <div className="flex min-w-0 flex-col">
                <p className="truncate font-display font-semibold">{user.name}</p>
                <p className="truncate text-[12.5px] text-ink-3">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <LoginButtons onNavigate={close} block />
            </div>
          )}

          <SearchForm onSearch={close} placeholder="Search courses" />

          <nav aria-label="Account" className="flex flex-col">
            {signedIn &&
              accountLinks.map(({ label, to, icon: Icon }) =>
                to ? (
                  <Link key={label} to={to} onClick={close} className={rowClass}>
                    <Icon className="size-[18px] text-ink-3" />
                    {label}
                  </Link>
                ) : (
                  <button key={label} type="button" onClick={showAccountSettingsToast} className={rowClass}>
                    <Icon className="size-[18px] text-ink-3" />
                    {label}
                  </button>
                )
              )}
            <Link to="/cart" onClick={close} className={rowClass}>
              <ShoppingCart className="size-[18px] text-ink-3" />
              Cart
              {cartCount > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/#teach" onClick={close} className={rowClass}>
              <GraduationCap className="size-[18px] text-ink-3" />
              Teach on Lumio
            </Link>
          </nav>

          <section aria-labelledby="mobile-categories" className="flex flex-col gap-2">
            <h2 id="mobile-categories" className="px-2 text-[12.5px] font-bold tracking-[0.06em] text-ink-3 uppercase font-sans">
              Categories
            </h2>
            <CategoryLinks layout="list" onNavigate={close} />
            <Link to="/courses" onClick={close} className="px-2 pt-1 text-sm font-semibold text-brand hover:underline">
              Browse all courses →
            </Link>
          </section>

          {signedIn && (
            <button
              type="button"
              onClick={() => {
                close()
                signOut()
              }}
              className={`${rowClass} border-t border-line pt-4 text-red hover:bg-red-bg hover:text-red`}
            >
              <LogOut className="size-[18px]" />
              Log out
            </button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
