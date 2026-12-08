# Design

**Feel:** bright, friendly and trustworthy, like a modern store. Indigo for action, deep indigo for weight, amber only for ratings and "Bestseller". The course covers bring the colour.
**Avoid:** purple-to-blue gradient washes, glassmorphism, emoji, stock photos, sparkle icons on everything, fake urgency beyond the one "2 days left" line.

## Colour (tokens in `globals.css`)
| Token | Hex | Use |
|---|---|---|
| bg / surface / sunken / hover | #f7f7fb / #fff / #f1f1f7 / #ececf5 | page / cards / accordion & segmented bg / hover & progress track |
| line / line-2 | #e6e6ef / #d6d6e4 | borders / inputs and secondary buttons |
| ink / ink-2 / ink-3 | #14142b / #4a4a68 / #686884 | text / body / meta |
| brand / hover / soft / line / ink | #4f46e5 / #4338ca / #eef0ff / #c9cbfb / #3730a3 | buttons, links, active states |
| deep / deep-2 / deep-ink | #1e1b4b / #2a2668 / #c7c6ef | course hero, footer, my-learning header, teach band, player header |
| star / amber / amber-bg | #f59e0b / #a15c07 / #fdf3d6 | star icons / rating numbers / Bestseller tag |
| green / red (+ -bg) | #047857 / #be123c | savings, completed, New tag / remove, % off, price timer |

## Type
- **Poppins** (500–700) for headings, prices, the logo, cover titles. **Figtree** (400–700) for everything else.
- Display clamp(40–64px)/600 · H1 clamp(30–40px)/600 · H2 28px · H3 20px · H4 16px · Lead 18px ink-2 · Body 15.5px · Small 14px · XS 12.5px · Eyebrow 13px/700 uppercase indigo.

## Layout
Max width 1280px, 32px padding (18px mobile). Header 72px. Sections 88–96px apart. Radius: buttons/inputs 12 (sm 10), cards 18, big panels 24–28, tags 6, chips and search fully round.

## Components
- **Header:** logo (34px indigo tile with a sunrise mark + "Lumio") · "Explore" ghost button · pill search (46px, indigo focus ring, inner "Search" pill button) · Teach on Lumio · My learning · wishlist, cart (badge), bell (red dot) · avatar (deep indigo, initials).
- **Buttons:** primary indigo/white (hover darker + soft indigo shadow, press scale .98); secondary white with line-2 border; ghost indigo text; white (on deep). Heights 48 / sm 40 / lg 54. Arrow icons nudge 3px on hover.
- **Chip:** 36px pill; active = ink bg, white text. **Tag:** 24px, radius 6, 12px/700: Bestseller (amber-bg, #7a4600), Top rated (brand-soft, brand-ink), New (green-bg, green), % off (red-bg, red).
- **CourseCard:** cover (lifts 4px with shadow on hover, glyph rotates −8° and scales) · wishlist heart button top-left (appears on hover; filled red when saved) · title Poppins 16/600 (turns indigo on hover) · instructor · rating row (4.8 amber, 5 stars, count) · "38.5 total hours · 312 lectures · All levels" · price (Poppins 17), struck-through original, badge.
- **CourseRow** (catalog list view, cart): 260px cover + text + price column.
- **Filter option:** 20px checkbox (radius 6) or radio; checked fills indigo with a check that scales in.
- **Accordion (curriculum):** sunken header with chevron that rotates; lecture rows with play/article icon, "Preview" link, length.
- **PurchaseCard:** cover with pulsing play button and "Preview this course" · price 32px + original + "83% off" tag · red "2 days left at this price" · Add to cart → becomes green "Added · Go to cart" · Buy now · guarantee line · includes list · Share / Gift / Apply coupon.
- **Progress bar:** 6px, hover track, indigo fill (green when complete) that grows from the left.
- **Deep sections:** use deep bg, white headings, deep-ink body, deep-2 tiles, and large thin circle outlines (#3d39a0) as the only decoration.

## Motion (presets in `motion.ts`)
| Where | What |
|---|---|
| Page content | fade up 26px, 0.9s, staggered 60–150 ms per block |
| Card grids | stagger 60 ms (catalog 40 ms); re-run on tab/filter change |
| Home hero | three floating cards (6–7 s loops, offset), pulsing play button, progress bar grows |
| Card hover | cover lifts 4px with shadow, glyph tilts, title turns indigo, heart fades in |
| Category / path tiles | lift 4px, shadow-pop, border brand-line; icon tilts |
| Accordion | chevron rotates 180°, rows fade in |
| Add to cart | button swaps with a pop to the green "Added" state + toast |
| Checkout | payment form slides/fades in for card; "Processing…" 1.2 s then success with a popping check |
| Rating bars, progress | grow from the left, staggered |
All easing `cubic-bezier(.2,.8,.2,1)`. Off under reduced motion.
