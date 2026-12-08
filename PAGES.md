# Pages and routes

| Route | Page | Reference |
|---|---|---|
| `/` | Home | Main.dc.html |
| `/courses` | Catalog (filters in the URL) | Catalog.dc.html |
| `/course/:slug` | Course detail | Course.dc.html |
| `/cart` | Cart | Cart.dc.html |
| `/checkout` | Checkout (own header, no footer) | Checkout.dc.html |
| `/my-learning` (`?tab=progress|completed|wishlist|certificates`) | My learning | MyLearning.dc.html |
| `/learn/:slug` | Course player (own header, no footer) | Player.dc.html |
| `/instructor/:id` | Instructor profile | Instructor.dc.html |
| `/login`, `/signup` | Sign in / sign up (no header/footer) | SignIn.dc.html |
| `*` | 404 with search and popular categories | — |

## Home
1. Hero (2 columns): "New · AI & machine learning career paths" pill → headline "Learn the skills that move your **career** forward" (career in indigo) → lead → big search (60px) → popular chips → avatar stack + "4.8 average rating / from learners in 140+ countries". Right: floating course preview card (pulsing play, "Preview · 2:14"), "Continue learning" card with progress, "Certificate earned" card, "1,240 learning right now" pill. Two large thin circles behind.
2. Explore top categories: 8 tiles (glyph tile, name, count) → `/courses?category=…`.
3. Trending now (white band): tabs All / Development / Data Science / Design / Business filter 8 CourseCards.
4. Career paths: 3 cards; the first is deep indigo ("Most popular").
5. Benefits strip on brand-soft: Lifetime access, Learn by building, Certificates, 30-day refund.
6. Learner stories: 3 testimonial cards.
7. Teach on Lumio deep band with 4 stat tiles and two buttons.

## Catalog
Breadcrumb, H1 "All courses" (or the category), subtitle, topic chips (single select). Two columns: sidebar filters (Rating radio with counts, Video duration, Level, Price, Features, "Not sure what to pick?" card) and results: count + scope, Sort select, grid/list toggle, active chips (removable), grid of CourseCards (3 cols) or CourseRows, empty state with "Clear all filters", pagination.

## Course detail
Deep hero: breadcrumb, title, subtitle, Bestseller + rating + student count, instructor link, updated/language/subtitles. Two columns below: left = What you’ll learn (2-col checklist), Course content accordion (Expand/Collapse all), Requirements, Description + Who it’s for, Instructor card, Reviews (big rating + distribution bars + 4 review cards with Helpful buttons + "Show all"), Students also bought (3 cards). Right = PurchaseCard overlapping the hero (sticky), then a "Training 5 or more people?" card. Mobile: sticky bottom bar.

## Cart
H1 + count. Items as rows: cover, title, instructor, badge + rating, meta, Remove / Save for later / Move to wishlist, price + original. Saved-for-later list with "Move to cart". Empty state. Right: total, original, "You save $X (Y% off)", Proceed to checkout, promotions (applied coupon chip + coupon input), guarantee card. Below: "You might also like" 4 cards. Totals come from the cart store.

## Checkout
Minimal header (logo, "Secure checkout", Back to cart). Left: Billing address (country, province), Payment method radio cards (Card with name/number/expiry/CVC and "save card", PayPal, Google Pay), Order details. Right: summary (original, discounts, total), terms, "Complete purchase · $31.98" → "Processing…" → success screen ("You’re enrolled!", Start learning, Go to My learning, the purchased course cards). On success, move cart items into owned courses.

## My learning
Deep header: greeting, "My learning", streak and certificate pills, tabs with counts. Continue card (resume lecture with progress) + Weekly goal card (ring 3/5 days, week dots, minutes). Grid of progress cards (status text, Certificate or Rate course). Wishlist tab = CourseCards. Certificates tab = certificate cards with Download PDF / Add to LinkedIn.

## Course player
Deep header: logo, course title, Leave a rating, progress ring with "37 of 312 complete", Exit. Left: video stage (dark, mock code slide), big play button, control bar (scrubber with buffered + played, play/pause, back 5s, next, time, speed cycle 1x→1.25x→1.5x→2x, CC, volume, settings, fullscreen). Tabs: Overview (lecture title, prev/next, description, 4 stat tiles, resources), Q&A (search + questions with upvotes), Notes (note at current time + saved notes), Announcements, Reviews. Right: Course content sidebar with sections and lecture checkboxes (persisted), current lecture highlighted. Keyboard: Space play/pause, ← → seek, M mute (only when the player has focus).

## Instructor profile
Eyebrow, name (52px), title, stat strip (students, reviews, rating, courses), About me, skill tags. Side card: big avatar with ring, location and since, Follow toggle, Send message, website/LinkedIn/YouTube. Then "My courses (3)" and "What students say about Daniel".

## Sign in
Split screen. Left: logo, title/subtitle switching between "Welcome back" and "Create your account", segmented Log in / Sign up, Google and Apple buttons, divider, form (name on sign up, email, password with show/hide, forgot link on log in), submit, terms. Right (deep, hidden on mobile): two floating course cards and a learner quote. Submitting sets the demo session and goes to the page the user came from (default `/my-learning`).
