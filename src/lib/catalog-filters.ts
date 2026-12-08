// Catalog filtering and sorting. Copy to src/lib/catalog-filters.ts.
// Filters live in the URL (?category=Development&rating=4.5&duration=0-10,20+&level=Beginner&sort=rating) so searches can be shared.
import type { Course, Category, Level } from "@/data/courses";

export type DurationBucket = "0-10" | "10-20" | "20+";
export type SortKey = "popular" | "rating" | "new" | "price-asc";

export type Filters = {
  q: string;
  category: Category | null;
  rating: 4.5 | 4 | 3.5 | null;
  duration: DurationBucket[];
  level: Level[];
  price: ("paid" | "free")[];
  features: string[]; // shown in the UI, not applied to demo data
  sort: SortKey;
};

export const emptyFilters: Filters = { q: "", category: null, rating: null, duration: [], level: [], price: [], features: [], sort: "popular" };

export const durationLabel: Record<DurationBucket, string> = { "0-10": "0–10 hours", "10-20": "10–20 hours", "20+": "20+ hours" };
export const sortLabel: Record<SortKey, string> = { popular: "Most popular", rating: "Highest rated", new: "Newest", "price-asc": "Price: low to high" };

export const bucketOf = (hours: number): DurationBucket => (hours < 10 ? "0-10" : hours < 20 ? "10-20" : "20+");

/** Courses matching everything except the sidebar facets (used for facet counts) */
export function baseResults(all: Course[], f: Filters): Course[] {
  const q = f.q.trim().toLowerCase();
  return all.filter((c) => (!f.category || c.category === f.category) && (!q || c.title.toLowerCase().includes(q)));
}

export function applyFilters(all: Course[], f: Filters): Course[] {
  let list = baseResults(all, f);
  if (f.rating) list = list.filter((c) => c.rating >= f.rating!);
  if (f.duration.length) list = list.filter((c) => f.duration.includes(bucketOf(c.hours)));
  if (f.level.length) list = list.filter((c) => f.level.includes(c.level));
  if (f.price.length === 1 && f.price[0] === "free") list = []; // every demo course is paid
  const sorted = [...list];
  if (f.sort === "popular") sorted.sort((a, b) => b.students - a.students);
  if (f.sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
  if (f.sort === "new") sorted.sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"));
  if (f.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  return sorted;
}

export function parseFilters(params: URLSearchParams): Filters {
  const list = (k: string) => (params.get(k) ?? "").split(",").filter(Boolean);
  const rating = Number(params.get("rating"));
  return {
    q: params.get("q") ?? "",
    category: (params.get("category") as Category | null) ?? null,
    rating: rating === 4.5 || rating === 4 || rating === 3.5 ? rating : null,
    duration: list("duration") as DurationBucket[],
    level: list("level") as Level[],
    price: list("price") as Filters["price"],
    features: list("features"),
    sort: (params.get("sort") as SortKey | null) ?? "popular",
  };
}

export function toParams(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.category) p.set("category", f.category);
  if (f.rating) p.set("rating", String(f.rating));
  if (f.duration.length) p.set("duration", f.duration.join(","));
  if (f.level.length) p.set("level", f.level.join(","));
  if (f.price.length) p.set("price", f.price.join(","));
  if (f.features.length) p.set("features", f.features.join(","));
  if (f.sort !== "popular") p.set("sort", f.sort);
  return p;
}

/** Removable chips above the results */
export function activeChips(f: Filters): { key: keyof Filters; value?: string; label: string }[] {
  const chips: { key: keyof Filters; value?: string; label: string }[] = [];
  if (f.category) chips.push({ key: "category", label: f.category });
  if (f.rating) chips.push({ key: "rating", label: `${f.rating} stars & up` });
  f.duration.forEach((d) => chips.push({ key: "duration", value: d, label: durationLabel[d] }));
  f.level.forEach((l) => chips.push({ key: "level", value: l, label: l }));
  f.price.forEach((p) => chips.push({ key: "price", value: p, label: p === "paid" ? "Paid" : "Free" }));
  f.features.forEach((x) => chips.push({ key: "features", value: x, label: x }));
  return chips;
}
