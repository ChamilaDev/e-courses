import { useEffect, useRef, useState } from "react"

/**
 * Sticky offset for a column that may be taller than the viewport: sticks by its top (gap px) when it
 * fits, otherwise by its bottom, so every part of it stays reachable while the page scrolls.
 */
export function useStickyTop<T extends HTMLElement>(gap = 24) {
  const ref = useRef<T>(null)
  const [top, setTop] = useState(gap)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setTop(Math.min(gap, window.innerHeight - el.offsetHeight - gap))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [gap])

  return { ref, top }
}
