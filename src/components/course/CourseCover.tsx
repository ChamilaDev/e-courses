import type { CSSProperties } from "react"
import type { Course } from "@/data/courses"
import { motifClass } from "@/lib/covers"
import { cn } from "@/lib/utils"

type CoverSize = "sm" | "md" | "lg"

type CourseCoverProps = {
  course: Pick<Course, "coverTitle" | "coverBg" | "coverFg" | "motif" | "glyph">
  size?: CoverSize
  /** Show the glyph tile. Defaults to on for md and lg, off for sm (cart thumbnails). */
  glyph?: boolean
  /** Print the coverTitle. Off where something else sits on the cover (purchase card preview). */
  title?: boolean
  /** Lift, shadow and glyph tilt when an ancestor with `group/course` is hovered. */
  interactive?: boolean
  className?: string
}


const sizes: Record<CoverSize, { box: string; tile: string; title: string }> = {
  sm: { box: "rounded-md p-2.5", tile: "top-2 right-2 size-9 rounded-[10px] text-[13px]", title: "text-sm" },
  // md shrinks inside narrow containers (2-up mobile grids) so the glyph never meets a two-line title
  md: {
    box: "rounded-lg p-3.5 @max-[240px]:p-2.5",
    tile: "top-3 right-3.5 size-14 rounded-[14px] text-lg @max-[240px]:top-2 @max-[240px]:right-2 @max-[240px]:size-9 @max-[240px]:rounded-[10px] @max-[240px]:text-[13px]",
    title: "text-[19px] @max-[240px]:text-[15px]",
  },
  lg: { box: "rounded-xl p-6", tile: "top-5 right-5 size-[72px] rounded-[18px] text-2xl", title: "text-[28px]" },
}

/**
 * Generated course cover (CLAUDE.md → Course covers): 16:9, coverBg, motif pattern in coverFg,
 * glyph tile top-right, coverTitle bottom-left in Poppins 700. Decorative: the real title sits next to it.
 */
export function CourseCover({ course, size = "md", glyph = size !== "sm", title = true, interactive = false, className }: CourseCoverProps) {
  const s = sizes[size]
  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container relative w-full",
        interactive &&
          "transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/course:-translate-y-1",
        className
      )}
    >
      {/* hover shadow lives on its own layer so only its opacity animates */}
      {interactive && (
        <span
          className={cn(
            "pointer-events-none absolute inset-0 opacity-0 shadow-[0_18px_30px_-18px_rgb(30_27_75/0.5)] transition-opacity duration-500 group-hover/course:opacity-100",
            s.box
          )}
        />
      )}
      <div
        className={cn("cover-pattern relative flex aspect-video items-end overflow-hidden", motifClass[course.motif], s.box)}
        style={{ backgroundColor: course.coverBg, color: course.coverFg } as CSSProperties}
      >
        {glyph && (
          <span
            className={cn(
              "absolute grid place-items-center bg-white/18 font-display font-bold",
              interactive &&
                "transition-transform duration-600 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/course:scale-108 group-hover/course:-rotate-8",
              s.tile
            )}
          >
            {course.glyph}
          </span>
        )}
        {title && (
        <span className={cn("max-w-[72%] font-display leading-[1.1] font-bold tracking-[-0.02em]", s.title)}>
          {course.coverTitle}
        </span>
        )}
      </div>
    </div>
  )
}
