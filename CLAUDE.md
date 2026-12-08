# Lumio — project rules for Claude Code

Lumio is an online course marketplace (like Udemy): browse courses, filter, view a course, add to cart, check out, and learn in a course player.
It is **front-end only**: no backend, no real payments, no video files, no auth server. All data lives in `src/data/courses.ts`. Cart, wishlist, progress and "signed in" live in client state persisted to localStorage. Forms validate, then show their success state.

## Read these first
- `DESIGN.md` — the look, components and motion. Follow it exactly.
- `PAGES.md` — every route, its sections in order, and its behaviour.
- `design-system/globals.css` — Tailwind v4 + shadcn theme. Copy to `src/index.css`.
- `design-system/motion.ts` → `src/lib/motion.ts` · `design-system/catalog-filters.ts` → `src/lib/catalog-filters.ts`
- `data/courses.ts` → `src/data/courses.ts` — courses, instructors, curriculum, reviews, categories, the demo user.
- `reference/*.dc.html` — the approved designs as HTML. Open the matching file in a browser before building a page (it loads `reference/lm.css`) and match its layout, spacing and copy. The data each page uses is in the script at the bottom of the file. Rebuild with React + Tailwind; don't paste the HTML.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** (`@tailwindcss/vite`) + **shadcn/ui** (Vite setup) for Button, Input, Select, Checkbox, RadioGroup, Tabs, Accordion, Sheet, Dialog, Popover, Tooltip, Progress, Sonner
- **React Router v7** (`createBrowserRouter`, data-free)
- **zustand** with `persist` for cart, wishlist, course progress and session
- **motion** (`motion/react`) for entrance, stagger, layout and hover animations
- **lucide-react** icons (stroke 1.8)
- **react-hook-form + zod** for checkout and sign-in forms

## Folder structure
```
src/
  main.tsx, App.tsx, routes.tsx
  index.css                       from design-system/globals.css
  data/courses.ts
  lib/motion.ts, lib/catalog-filters.ts, lib/utils.ts (cn, formatters)
  store/cart.ts, store/wishlist.ts, store/progress.ts, store/session.ts
  components/layout/              SiteHeader, MobileMenu, SiteFooter, CheckoutHeader, PlayerHeader, ScrollToTop
  components/course/              CourseCover, CourseCard, CourseRow, Rating, Stars, PriceTag, Badge, WishlistButton, PurchaseCard, CurriculumAccordion, RatingBreakdown, ReviewCard
  components/catalog/             FilterSidebar, FilterSheet (mobile), ActiveChips, SortSelect, ViewToggle, Pagination, EmptyResults
  components/learning/            ContinueCard, WeeklyGoal, ProgressCourseCard, CertificateCard
  components/player/              VideoStage, PlayerControls, LectureSidebar, LectureTabs
  components/ui/                  shadcn components + Avatar, Eyebrow, SectionHeader, IconTile
  pages/                          Home, Catalog, CourseDetail, Cart, Checkout, MyLearning, Player, InstructorProfile, SignIn, NotFound
```

## Rules
- Data only from `src/data/courses.ts`; components never hard-code course facts.
- Theme tokens only (`bg-brand`, `text-ink-3`, `bg-deep`…). The only raw colours allowed in components are each course's `coverBg/coverFg`, avatar colours and category tile colours, which come from data.
- **Course covers** are generated (no images): `CourseCover` = 16:9, `coverBg`, `motif-*` pattern in `coverFg`, glyph tile top-right, `coverTitle` bottom-left in Poppins 700. Same component everywhere, with `size` sm/md/lg.
- Primary buttons are indigo with white text. Ratings: number in `text-amber` bold, stars in `text-star`.
- Catalog filters live in the URL via `parseFilters()` / `toParams()`.
- Cart: adding shows a sonner toast with "Go to cart"; the header cart badge counts items. "Buy now" adds the course and goes to checkout.
- Accessibility: one h1 per page, landmarks, real buttons/links, labelled inputs, `aria-pressed` on toggles, `aria-expanded` on accordions, visible focus rings, 4.5:1 text contrast, keyboard-usable player controls.
- Motion: `MotionConfig reducedMotion="user"`; animate only transform and opacity; lists stagger 40–60 ms.
- Responsive at 1440, 1024, 768 and 390. Below 1024 the catalog sidebar becomes a "Filters · n" Sheet, the course purchase card becomes a sticky bottom bar (price + Add to cart), and the player's lecture list moves into a tab.
- After each step run `npm run build` and `npm run lint` and fix every error. No `any`.
