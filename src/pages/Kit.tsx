import { useState, type ReactNode } from "react"
import { ArrowRight, Heart, Info, ShoppingCart, Trash2 } from "lucide-react"
import { motion } from "motion/react"
import { CourseBadge, Tag } from "@/components/course/Badge"
import { CourseCard } from "@/components/course/CourseCard"
import { CourseCover } from "@/components/course/CourseCover"
import { CourseRow } from "@/components/course/CourseRow"
import { PriceTag } from "@/components/course/PriceTag"
import { Rating } from "@/components/course/Rating"
import { WishlistButton } from "@/components/course/WishlistButton"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Chip } from "@/components/ui/chip"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { courseById, courses, curriculum, type Course } from "@/data/courses"
import { useAddToCart } from "@/hooks/useAddToCart"
import { sortLabel, type SortKey } from "@/lib/catalog-filters"
import { rise, stagger } from "@/lib/motion"
import { useCart, useCartTotals } from "@/store/cart"
import { useProgress } from "@/store/progress"
import { useSession } from "@/store/session"
import { useWishlist } from "@/store/wishlist"

/** Temporary design kit (/kit): every shared piece on one page. Remove before launch. */
export default function Kit() {
  return (
    <main className="mx-auto max-w-[1280px] px-[18px] py-16 md:px-8">
      <motion.header initial="hidden" animate="show" variants={rise} custom={0} className="mb-14 flex flex-col gap-3">
        <p className="eyebrow">Temporary · /kit</p>
        <h1 className="text-h1">Lumio component kit</h1>
        <p className="text-lead max-w-2xl">Covers, cards, buttons, tags, chips and form controls, wired to the real stores.</p>
      </motion.header>

      <div className="flex flex-col gap-20">
        <StoreSection />
        <CoversSection />
        <CardsSection />
        <RowsSection />
        <ButtonsSection />
        <TagsSection />
        <ChipsSection />
        <FormsSection />
        <OverlaysSection />
      </div>
    </main>
  )
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-1 border-b border-line pb-3">
        <h2 className="text-h2">{title}</h2>
        {note && <p className="text-sm text-ink-3">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function StoreSection() {
  const totals = useCartTotals()
  const saved = useCart((s) => s.saved)
  const wishlist = useWishlist((s) => s.ids)
  const owned = useProgress((s) => s.owned)
  const { signedIn, user, signIn, signOut } = useSession()
  const addToCart = useAddToCart()
  const python = courseById("python")

  const resetDemo = () => {
    ;["lumio-cart", "lumio-wishlist", "lumio-progress", "lumio-session"].forEach((k) => localStorage.removeItem(k))
    window.location.reload()
  }

  return (
    <Section title="Stores" note="Persisted to localStorage and seeded from `me` on first load.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Cart" value={`${totals.count} items · ${totals.totalLabel}`} detail={`Was ${totals.originalLabel} · you save ${totals.savingsLabel} (${totals.percentSaved}% off) · ${saved.length} saved for later`} />
        <Stat label="Wishlist" value={`${wishlist.length} courses`} detail={wishlist.join(", ") || "Empty"} />
        <Stat label="Owned" value={`${owned.length} courses`} detail={owned.map((o) => `${o.courseId} ${o.progress}%`).join(" · ")} />
        <Stat label="Session" value={signedIn ? `Signed in` : "Signed out"} detail={user ? `${user.name} (${user.initials})` : "No user"} />
      </div>
      <div className="flex flex-wrap gap-3">
        {python && (
          <Button size="sm" onClick={() => addToCart(python)}>
            <ShoppingCart /> Add Python to cart
          </Button>
        )}
        <Button size="sm" variant="secondary" onClick={() => useProgress.getState().toggleLecture("python", "s1-l1")}>
          Toggle lecture python · s1-l1
        </Button>
        <Button size="sm" variant="secondary" onClick={() => (signedIn ? signOut() : signIn())}>
          {signedIn ? "Sign out" : "Sign in"}
        </Button>
        <Button size="sm" variant="ghost" onClick={resetDemo}>
          Reset demo data
        </Button>
      </div>
    </Section>
  )
}

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-5">
      <p className="text-[12.5px] font-bold tracking-[0.06em] text-ink-3 uppercase">{label}</p>
      <p className="font-display text-lg font-semibold">{value}</p>
      <p className="text-sm text-ink-3">{detail}</p>
    </div>
  )
}

function CoversSection() {
  const react = courses[0]!
  return (
    <Section title="Course covers" note="All 12 courses at md, then one course at sm / md / lg.">
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger(0.04)}
        className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4"
      >
        {courses.map((c) => (
          <motion.li key={c.id} variants={rise} custom={0} className="flex flex-col gap-2">
            <CourseCover course={c} size="md" />
            <p className="text-[12.5px] text-ink-3">
              {c.id} · {c.motif}
            </p>
          </motion.li>
        ))}
      </motion.ul>
      <div className="grid items-end gap-6 md:grid-cols-[180px_280px_minmax(0,1fr)]">
        <Labeled label="sm (no glyph)">
          <CourseCover course={react} size="sm" />
        </Labeled>
        <Labeled label="md">
          <CourseCover course={react} size="md" />
        </Labeled>
        <Labeled label="lg">
          <CourseCover course={react} size="lg" />
        </Labeled>
      </div>
    </Section>
  )
}

function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      {children}
      <p className="text-[12.5px] text-ink-3">{label}</p>
    </div>
  )
}

function CardsSection() {
  return (
    <Section title="CourseCard" note="Hover: cover lifts with a shadow, glyph tilts, title turns indigo, heart fades in. The heart toggles the wishlist store.">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={stagger(0.06)}
        className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
      >
        {courses.slice(0, 8).map((c) => (
          <motion.div key={c.id} variants={rise} custom={0}>
            <CourseCard course={c} />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

function RowsSection() {
  const items = useCart((s) => s.items)
  const saved = useCart((s) => s.saved)
  const { remove, saveForLater, moveToCart } = useCart()
  const addWish = useWishlist((s) => s.add)
  const inCart = items.map(courseById).filter((c): c is Course => Boolean(c))
  const later = saved.map(courseById).filter((c): c is Course => Boolean(c))

  return (
    <Section title="CourseRow" note="List view (catalog) and cart view. The cart rows below are the live cart.">
      <div>
        <h3 className="text-h3 mb-2">List</h3>
        {courses.slice(2, 5).map((c) => (
          <CourseRow key={c.id} course={c} headingLevel="h4" />
        ))}
      </div>
      <div>
        <h3 className="text-h3 mb-2">Cart ({inCart.length})</h3>
        {inCart.length === 0 && <p className="text-sm text-ink-3">Cart is empty. Use “Add Python to cart” above or Reset demo data.</p>}
        {inCart.map((c) => (
          <CourseRow
            key={c.id}
            course={c}
            variant="cart"
            headingLevel="h4"
            actions={
              <>
                <Button variant="ghost" size="sm" className="h-8 px-2 text-red hover:bg-red-bg hover:text-red" onClick={() => remove(c.id)}>
                  <Trash2 /> Remove
                </Button>
                <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => saveForLater(c.id)}>
                  Save for later
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2"
                  onClick={() => {
                    addWish(c.id)
                    remove(c.id)
                  }}
                >
                  <Heart /> Move to wishlist
                </Button>
              </>
            }
          />
        ))}
        {later.length > 0 && (
          <>
            <h3 className="text-h3 mt-8 mb-2">Saved for later ({later.length})</h3>
            {later.map((c) => (
              <CourseRow
                key={c.id}
                course={c}
                variant="cart"
                headingLevel="h4"
                actions={
                  <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => moveToCart(c.id)}>
                    Move to cart
                  </Button>
                }
              />
            ))}
          </>
        )}
      </div>
    </Section>
  )
}

function ButtonsSection() {
  const variants = ["default", "secondary", "ghost", "destructive", "link"] as const
  return (
    <Section title="Buttons" note="Heights 48 / sm 40 / lg 54 · radius 12 (sm 10) · arrows nudge 3px on hover.">
      <div className="flex flex-col gap-4">
        {variants.map((v) => (
          <div key={v} className="flex flex-wrap items-center gap-3">
            <span className="w-24 text-[12.5px] text-ink-3">{v}</span>
            <Button variant={v} size="sm">
              Small
            </Button>
            <Button variant={v}>
              Default <ArrowRight data-arrow />
            </Button>
            <Button variant={v} size="lg">
              Large <ArrowRight data-arrow />
            </Button>
            <Button variant={v} disabled>
              Disabled
            </Button>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <span className="w-24 text-[12.5px] text-ink-3">icon</span>
          <Button size="icon-sm" variant="secondary" aria-label="Info">
            <Info />
          </Button>
          <Button size="icon" variant="secondary" aria-label="Cart">
            <ShoppingCart />
          </Button>
          <Button size="icon-lg" aria-label="Cart">
            <ShoppingCart />
          </Button>
        </div>
      </div>
      <div className="relative flex flex-wrap items-center gap-3 overflow-hidden rounded-2xl bg-deep p-8">
        <span className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full border border-[#3d39a0]" />
        <span className="w-24 text-[12.5px] text-deep-ink">on deep</span>
        <Button variant="white">
          Start teaching <ArrowRight data-arrow />
        </Button>
        <Button className="border-white/25 bg-transparent text-white hover:bg-deep-2">Learn more</Button>
      </div>
    </Section>
  )
}

function TagsSection() {
  const react = courses[0]!
  return (
    <Section title="Tags, ratings, prices">
      <div className="flex flex-wrap items-center gap-3">
        <CourseBadge badge="Bestseller" />
        <CourseBadge badge="Top rated" />
        <CourseBadge badge="New" />
        <Tag tone="off">83% off</Tag>
        <Tag>Neutral</Tag>
      </div>
      <div className="flex flex-wrap items-center gap-8">
        <Rating value={4.8} count={12480} />
        <Rating value={4.6} count={3120} size="md" countLabel="ratings" />
        <Rating value={4.3} size="lg" />
      </div>
      <div className="flex flex-wrap items-end gap-8">
        <PriceTag course={react} />
        <PriceTag course={react} size="lg" priceClassName="text-brand" />
        <PriceTag course={react} size="xl" showOff />
      </div>
      <div className="flex items-center gap-3">
        <WishlistButton courseId="react" courseTitle={react.title} variant="inline" />
        <span className="text-sm text-ink-3">Inline wishlist button (same store as the cards)</span>
      </div>
    </Section>
  )
}

function ChipsSection() {
  const topics = ["All", "Web development", "Data science", "AI", "Design", "Business"]
  const [active, setActive] = useState("All")
  return (
    <Section title="Chips" note="Single select, aria-pressed.">
      <div className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <Chip key={t} active={active === t} onClick={() => setActive(t)}>
            {t}
          </Chip>
        ))}
      </div>
    </Section>
  )
}

function FormsSection() {
  const [sort, setSort] = useState<SortKey>("popular")
  return (
    <Section title="Form controls">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label htmlFor="kit-email">Email</Label>
            <Input id="kit-email" type="email" placeholder="you@example.com" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="kit-invalid">Card number</Label>
            <Input id="kit-invalid" aria-invalid defaultValue="4242 42" aria-describedby="kit-invalid-msg" />
            <p id="kit-invalid-msg" className="text-sm text-red">
              Enter a 16-digit card number.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="kit-sort">Sort by</Label>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger id="kit-sort" className="w-60">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(sortLabel) as SortKey[]).map((k) => (
                  <SelectItem key={k} value={k}>
                    {sortLabel[k]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold">Progress</p>
            <Progress value={37} aria-label="Course progress" />
            <Progress value={100} aria-label="Completed course" />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 font-display text-base font-semibold">Level</legend>
            {["Beginner", "Intermediate", "All levels"].map((l, i) => (
              <div key={l} className="flex items-center gap-3">
                <Checkbox id={`kit-level-${i}`} defaultChecked={i === 0} />
                <Label htmlFor={`kit-level-${i}`} className="font-normal text-ink-2">
                  {l}
                </Label>
              </div>
            ))}
          </fieldset>
          <fieldset>
            <legend className="mb-3 font-display text-base font-semibold">Rating</legend>
            <RadioGroup defaultValue="4.5" className="gap-3">
              {[4.5, 4, 3.5].map((r) => (
                <div key={r} className="flex items-center gap-3">
                  <RadioGroupItem value={String(r)} id={`kit-rating-${r}`} />
                  <Label htmlFor={`kit-rating-${r}`} className="font-normal text-ink-2">
                    <Rating value={r} /> & up
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </fieldset>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="qa">Q&amp;A</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="text-ink-2">Underline tabs with a 2px indigo bar.</TabsContent>
        <TabsContent value="qa" className="text-ink-2">Questions go here.</TabsContent>
        <TabsContent value="notes" className="text-ink-2">Notes go here.</TabsContent>
      </Tabs>

      <div className="rounded-2xl bg-deep px-8 pt-4 pb-6">
        <Tabs defaultValue="progress">
          <TabsList variant="deep">
            <TabsTrigger value="progress">In progress</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
          </TabsList>
          <TabsContent value="progress" className="text-deep-ink">Deep header variant.</TabsContent>
          <TabsContent value="completed" className="text-deep-ink">Completed courses.</TabsContent>
          <TabsContent value="wishlist" className="text-deep-ink">Saved courses.</TabsContent>
        </Tabs>
      </div>

      <Accordion type="multiple" defaultValue={["s0"]}>
        {curriculum.slice(0, 3).map((s, i) => (
          <AccordionItem key={s.title} value={`s${i}`}>
            <AccordionTrigger>
              <span className="grow">{s.title}</span>
              <span className="text-sm font-normal text-ink-3">
                {s.lectures} lectures · {s.length}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              {s.items.map((l) => (
                <div key={l.title} className="flex items-center justify-between px-5 py-2.5 text-sm text-ink-2">
                  <span>{l.title}</span>
                  <span className="text-ink-3">{l.length}</span>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  )
}

function OverlaysSection() {
  return (
    <Section title="Overlays">
      <div className="flex flex-wrap items-center gap-3">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="sm">
              Hover for tooltip
            </Button>
          </TooltipTrigger>
          <TooltipContent>Lifetime access</TooltipContent>
        </Tooltip>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary" size="sm">
              Open dialog
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply a coupon</DialogTitle>
              <DialogDescription>Enter a code to see your new price.</DialogDescription>
            </DialogHeader>
            <Input aria-label="Coupon code" placeholder="LEARNNOW" />
            <DialogFooter>
              <Button>Apply</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="secondary" size="sm">
              Filters · 2
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Mobile filter sheet.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </Section>
  )
}
