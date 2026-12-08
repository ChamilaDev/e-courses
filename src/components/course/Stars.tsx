import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

type StarsProps = {
  /** 0–5; the last star is filled proportionally */
  value: number
  size?: number
  className?: string
}

/** Five stars in text-star. Decorative: pair it with the number (see Rating). */
export function Stars({ value, size = 14, className }: StarsProps) {
  return (
    <span aria-hidden="true" className={cn("inline-flex gap-px", className)}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.min(1, Math.max(0, value - i))
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star className="absolute inset-0 text-line-2" fill="currentColor" strokeWidth={0} style={{ width: size, height: size }} />
            {fill > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="text-star" fill="currentColor" strokeWidth={0} style={{ width: size, height: size }} />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}
