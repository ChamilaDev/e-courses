import type { Course } from "@/data/courses"

/** Course motif → pattern utility from index.css (literal names so Tailwind generates them). */
export const motifClass: Record<Course["motif"], string> = {
  grid: "motif-grid",
  dots: "motif-dots",
  lines: "motif-lines",
  rings: "motif-rings",
}
