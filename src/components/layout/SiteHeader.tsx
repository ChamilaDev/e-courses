import { useState } from "react"
import { Bell, ChevronDown, Flame, Heart, LayoutGrid, LogOut, Menu, PlayCircle, ShoppingCart } from "lucide-react"
import { Link, NavLink } from "react-router-dom"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { courseById, me } from "@/data/courses"
import { showAccountSettingsToast, useSignOut } from "@/hooks/useSignOut"
import { cn } from "@/lib/utils"
import { useCart } from "@/store/cart"
import { useSession } from "@/store/session"
import { accountLinks } from "./account"
import { CategoryLinks } from "./CategoryLinks"
import { LoginButtons } from "./LoginButtons"
import { Logo } from "./Logo"
import { MobileMenu } from "./MobileMenu"
import { SearchForm } from "./SearchForm"

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-sm px-1 py-2 text-[15px] font-medium whitespace-nowrap transition-colors outline-none hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
    isActive ? "text-brand" : "text-ink-2"
  )

const iconButtonClass =
  "relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-ink-2 transition-colors outline-none hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

/** Site header (DESIGN.md → Header, reference/Nav.dc.html). Below 1024px: logo, cart and the menu button. */
export function SiteHeader() {
  const { signedIn } = useSession()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative z-30 border-b border-line bg-surface">
      <a
        href="#main"
        className="sr-only rounded-md bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[72px] items-center gap-3 lg:gap-5">
        <Logo />
        <ExploreMenu />
        <SearchForm className="hidden max-w-[520px] flex-1 lg:flex" />
        {/* below 1024 the search is hidden, so this pushes cart and menu to the right */}
        <span className="grow lg:hidden" />

        <nav aria-label="Main" className="hidden items-center gap-5 lg:ml-auto lg:flex">
          {/* the Teach on Lumio band on Home; shown from 1280px so the search keeps its room at 1024 */}
          <Link to="/#teach" className={cn(navLinkClass({ isActive: false }), "hidden xl:inline")}>
            Teach on Lumio
          </Link>
          {signedIn && (
            <NavLink to="/my-learning" end className={navLinkClass}>
              My learning
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-1">
          {signedIn && (
            <Link to="/my-learning?tab=wishlist" aria-label="Wishlist" className={cn(iconButtonClass, "hidden lg:grid")}>
              <Heart className="size-5" />
            </Link>
          )}
          <CartButton />
          {signedIn && <Notifications />}
        </div>

        {signedIn ? (
          <AccountMenu />
        ) : (
          <div className="hidden items-center gap-2 lg:flex">
            <LoginButtons />
          </div>
        )}

        <MobileMenu open={menuOpen} onOpenChange={setMenuOpen}>
          <button type="button" aria-label="Open menu" className={cn(iconButtonClass, "lg:hidden")}>
            <Menu className="size-[22px]" />
          </button>
        </MobileMenu>
      </div>
    </header>
  )
}

function ExploreMenu() {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="hidden text-ink-2 hover:text-brand lg:inline-flex aria-expanded:text-brand">
          <LayoutGrid className="size-4" />
          Explore
          <ChevronDown className="size-3.5 transition-transform duration-200 group-aria-expanded/button:rotate-180" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={14} className="w-[580px] gap-0 p-3">
        <p className="px-2.5 pt-1 pb-2 text-[12.5px] font-bold tracking-[0.06em] text-ink-3 uppercase">Browse categories</p>
        <CategoryLinks onNavigate={() => setOpen(false)} />
        <div className="mt-2 border-t border-line px-2.5 pt-3 pb-1">
          <Link
            to="/courses"
            onClick={() => setOpen(false)}
            className="text-sm font-semibold text-brand outline-none hover:text-brand-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Browse all courses →
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function CartButton() {
  const count = useCart((s) => s.items.length)
  return (
    <Link to="/cart" aria-label={`Cart, ${count} ${count === 1 ? "course" : "courses"}`} className={iconButtonClass}>
      <ShoppingCart className="size-5" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-[5px] right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full border-2 border-surface bg-brand px-[5px] text-[11px] leading-none font-bold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  )
}

function Notifications() {
  const [unread, setUnread] = useState(true)
  const resume = me.resume
  const resumeCourse = courseById(resume.courseId)
  const daysDone = me.weekDone.filter(Boolean).length

  return (
    <Popover onOpenChange={(o) => o && setUnread(false)}>
      <PopoverTrigger asChild>
        <button type="button" aria-label={unread ? "Notifications, 2 new" : "Notifications"} className={cn(iconButtonClass, "hidden lg:grid")}>
          <Bell className="size-5" />
          {unread && <span aria-hidden="true" className="absolute top-2.5 right-[11px] size-2.5 rounded-full border-2 border-surface bg-red" />}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={10} className="w-80 gap-1 p-2">
        <p className="px-2 pt-1 pb-1.5 font-display text-[15px] font-semibold">Notifications</p>
        {resumeCourse && (
          <Link
            to={`/learn/${resumeCourse.slug}`}
            className="flex gap-3 rounded-lg p-2 outline-none hover:bg-sunken focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
              <PlayCircle className="size-[18px]" />
            </span>
            <span className="text-sm text-ink-2">
              <b className="font-semibold text-ink">Pick up where you left off.</b> {resume.title} · {resume.minutesLeft} min left
            </span>
          </Link>
        )}
        <div className="flex gap-3 rounded-lg p-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-amber-bg text-amber">
            <Flame className="size-[18px]" />
          </span>
          <span className="text-sm text-ink-2">
            <b className="font-semibold text-ink">{me.streakDays}-day streak.</b> {daysDone} of {me.weeklyGoalDays} days done this week.
          </span>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function AccountMenu() {
  const user = useSession((s) => s.user)
  const signOut = useSignOut()
  if (!user) return null

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className="hidden shrink-0 cursor-pointer rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:block"
      >
        <Avatar initials={user.initials} size={38} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-64">
        <DropdownMenuLabel className="flex items-center gap-3 py-2.5">
          <Avatar initials={user.initials} size={40} />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[15px] font-semibold text-ink">{user.name}</span>
            <span className="truncate text-[12.5px] font-normal text-ink-3">{user.email}</span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {accountLinks.map(({ label, to, icon: Icon }) =>
          to ? (
            <DropdownMenuItem key={label} asChild>
              <Link to={to}>
                <Icon className="size-[18px]" />
                {label}
              </Link>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem key={label} onSelect={showAccountSettingsToast}>
              <Icon className="size-[18px]" />
              {label}
            </DropdownMenuItem>
          )
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={signOut}>
          <LogOut className="size-[18px]" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
