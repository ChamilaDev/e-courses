# Lumio: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`, then rename the folder from `lumio` to whatever you like (for example `lumio-courses`).
2. Make sure `CLAUDE.md` sits directly inside that folder, not one folder deeper.
3. Open a terminal there and run `claude`. Claude Code reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order. After each one, check it in the browser (`npm run dev`, usually http://localhost:5173) before pasting the next.
5. Don't rename `design-system`, `data` or `reference`; the prompts look for them by name.

Tip: use plan mode (Shift+Tab twice) for prompt 1, approve the plan, then let it run. Run `/clear` between prompts if the session gets long.

---

## Prompt 1: Project setup
```
Read CLAUDE.md, DESIGN.md and PAGES.md first.

Set up the project in this folder (keep the existing docs and folders):
- React + Vite + TypeScript (react-ts template, in the current folder), following the official shadcn/ui Vite guide with Tailwind CSS v4 and the "@/" alias.
- Install react-router-dom, zustand, motion, lucide-react, sonner, react-hook-form, zod, @hookform/resolvers, tw-animate-css.
- Replace src/index.css with design-system/globals.css.
- Copy data/courses.ts to src/data/courses.ts, design-system/motion.ts to src/lib/motion.ts and design-system/catalog-filters.ts to src/lib/catalog-filters.ts.
- Add shadcn components: button, input, label, select, checkbox, radio-group, tabs, accordion, sheet, dialog, popover, tooltip, progress, separator, sonner.
- Restyle them to DESIGN.md: buttons radius 12 (sm 10), heights 48/40/54, primary indigo with white text and a soft indigo shadow on hover, secondary white with line-2 border, ghost indigo; inputs 48px with an indigo focus ring; checkbox radius 6 filling indigo; tabs as an underline style with a 2px indigo bar.
- App.tsx: <MotionConfig reducedMotion="user">, <Toaster />, RouterProvider. routes.tsx with every route from PAGES.md pointing to placeholder pages that show their title.

Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: Course components and stores
```
Build the shared pieces:
- src/components/course: CourseCover (generated cover per CLAUDE.md, sizes sm/md/lg), Stars, Rating (amber number + stars + count), PriceTag (price, struck-through original, optional % off), CourseBadge, WishlistButton (heart, aria-pressed, fills red), CourseCard and CourseRow exactly as DESIGN.md with the hover motion (cover lift + shadow, glyph tilt, title turns indigo, heart fades in).
- src/store with zustand + persist: cart (ids, add, remove, saveForLater, moveToCart, clear, totals using usd()), wishlist (toggle, has), progress (owned courses with progress %, completed lecture ids per course, toggleLecture), session (signedIn, user from data `me`, signIn, signOut). Seed cart, wishlist and owned courses from `me` on first load.
- A temporary /kit route that shows covers for all 12 courses, both card types, buttons, tags, chips and form controls.
Build and lint.
```

## Prompt 3: Layout — header, footer, mobile menu
```
Open reference/Nav.dc.html and reference/Footer.dc.html in the browser and match them.
- SiteHeader per DESIGN.md: search submits to /courses?q=…; cart badge reads the cart store; avatar opens a dropdown (My learning, Wishlist, Account settings, Log out). If not signed in, show "Log in" and "Sign up" buttons instead of the avatar and My learning.
- "Explore" opens a mega popover listing the 8 categories (glyph tile, name, count) linking to the catalog.
- MobileMenu (Sheet) below 1024px with search, categories and account links.
- SiteFooter (deep indigo) with the columns, language selector, legal links and social icons.
- CheckoutHeader and PlayerHeader variants for those routes; ScrollToTop on navigation.
Build and lint.
```

## Prompt 4: Home
```
Open reference/Main.dc.html and build the Home page per PAGES.md, in order, with the motion from DESIGN.md:
hero with search and the floating cards (motion float loops, pulsing play, progress grow), categories grid, Trending now with working tabs (stagger re-runs on tab change), career paths, benefits strip, learner stories, Teach on Lumio band.
Use whileInView (once) for sections below the fold. Check 1440, 1024, 768 and 390. Build and lint.
```

## Prompt 5: Catalog with filters
```
Open reference/Catalog.dc.html and build /courses per PAGES.md using lib/catalog-filters.ts:
- Filters, sort and view read from and write to the URL (parseFilters / toParams), so the back button and shared links work. The search query (?q=) filters titles.
- Facet counts come from baseResults(). Active chips are removable; "Clear all" resets.
- Grid (3 cols) or list view; results animate with layout + stagger when filters change; empty state.
- Below 1024px the sidebar becomes a "Filters · n" Sheet with an "Show n results" button.
- Pagination UI (static pages in the demo).
Build and lint.
```

## Prompt 6: Course detail
```
Open reference/Course.dc.html and build /course/:slug per PAGES.md for any course (use the shared curriculum, reviews and rating distribution for every course in the demo):
- Deep hero, then the two columns with the PurchaseCard overlapping the hero and sticky on desktop.
- Add to cart (toast + green "Added · Go to cart"), Buy now (adds and goes to /checkout), wishlist, Share copies the URL, Apply coupon opens a small input.
- Curriculum Accordion with Expand/Collapse all; Preview links open a Dialog with a mock video stage.
- Rating breakdown bars grow in view; reviews with Helpful buttons.
- Students also bought (3 cards). On mobile, a sticky bottom bar with price + Add to cart.
- 404 state for an unknown slug.
Build and lint.
```

## Prompt 7: Cart and checkout
```
Open reference/Cart.dc.html and reference/Checkout.dc.html.
1. /cart from the cart store: rows with Remove / Save for later / Move to wishlist (animate out with layout), saved-for-later list, empty state, summary with total, original, savings and % off, coupon chip (WINTER26 applied) and coupon input, guarantee card, "You might also like".
2. /checkout: react-hook-form + zod (card fields only required when Card is selected; simple format checks), payment method radio cards with the card form animating in, order details and summary from the cart. Submit → 1.2 s "Processing…" → success view ("You’re enrolled!"), move cart items into owned courses with 0% progress, clear the cart. If the cart is empty, show a friendly message linking to the catalog.
Build and lint.
```

## Prompt 8: My learning and the course player
```
Open reference/MyLearning.dc.html and reference/Player.dc.html.
1. /my-learning per PAGES.md: deep header with streak and certificates, tabs synced to ?tab=, Continue card, Weekly goal ring (SVG, animated), progress cards (status text, Certificate or Rate course), Wishlist tab (CourseCards, removable), Certificates tab.
2. /learn/:slug: PlayerHeader with a progress ring computed from completed lectures; VideoStage with the mock code slide, big play button and a control bar where play/pause, speed cycle and the scrubber work (simulate playback time with an interval while playing); lecture tabs (Overview, Q&A, Notes with add-note at the current time, Announcements, Reviews); LectureSidebar with sections and checkboxes that update the progress store; current lecture highlighted; prev/next lecture. Keyboard shortcuts only when the player is focused. On mobile the sidebar becomes a "Course content" tab.
Build and lint.
```

## Prompt 9: Instructor profile and sign in
```
Open reference/Instructor.dc.html and reference/SignIn.dc.html.
1. /instructor/:id per PAGES.md (Daniel Okafor has full content; other instructors use their data with a short default bio): stat strip, about, skills, side card with Follow toggle, their courses, student quotes.
2. /login and /signup on one component: segmented switch updates the URL, react-hook-form + zod validation, show/hide password, Google/Apple buttons (toast "Demo only"). Submit signs in through the session store and redirects to the ?next= page or /my-learning. Protect /my-learning, /learn/:slug and /checkout: redirect to /login?next=… when signed out.
Build and lint.
```

## Prompt 10: QA and polish
```
Do a full pass against PAGES.md, DESIGN.md and the reference files:
- Every route at 1440, 1024, 768 and 390: fix overflow, wrapping and spacing.
- Keyboard: tab through each page; focus rings visible; Sheets/Dialogs trap focus; accordion and tabs work with the keyboard; player shortcuts only when focused.
- Turn on "reduce motion" in the OS: nothing moves, everything is visible.
- Numbers add up: cart totals, savings and % off; course counts per facet; progress ring vs completed lectures.
- Lighthouse 95+ on accessibility, best practices and SEO; set a title and meta description per route (react-router `handle` + a small useDocumentTitle hook).
- No hard-coded hex values outside data. No any. Remove the /kit route.
- npm run build and npm run lint with zero warnings. Give me a short list of what you changed.
```

## Optional prompt 11: Deploy to Vercel
```
Prepare for Vercel: add a vercel.json rewrite so client-side routes work on refresh, confirm the build output, and give me the exact steps to deploy from GitHub.
```

---

## Notes
- Everything is demo data in `src/data/courses.ts`. To add a course, add an object there (covers are generated from `coverBg`, `coverFg`, `motif` and `glyph`).
- The sign-in, payments and video are simulated. Hooking up a real backend (auth, Stripe, video hosting) is a separate step.
