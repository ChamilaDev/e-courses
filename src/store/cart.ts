import { useMemo } from "react"
import { create } from "zustand"
import { persist } from "zustand/middleware"
import { courseById, me, usd, type Course } from "@/data/courses"

type CartState = {
  /** Course ids in the cart, in the order they were added */
  items: string[]
  /** Course ids saved for later */
  saved: string[]
  add: (id: string) => void
  remove: (id: string) => void
  saveForLater: (id: string) => void
  moveToCart: (id: string) => void
  removeSaved: (id: string) => void
  clear: () => void
  /** Applied promotion code (display only: demo prices already include the discount) */
  coupon: string | null
  applyCoupon: (code: string) => void
  removeCoupon: () => void
}

const without = (list: string[], id: string) => list.filter((x) => x !== id)
const withId = (list: string[], id: string) => (list.includes(id) ? list : [...list, id])

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      // first load: seeded from the demo user
      items: [...me.cart],
      saved: [],
      add: (id) => set((s) => ({ items: withId(s.items, id), saved: without(s.saved, id) })),
      remove: (id) => set((s) => ({ items: without(s.items, id) })),
      saveForLater: (id) => set((s) => ({ items: without(s.items, id), saved: withId(s.saved, id) })),
      moveToCart: (id) => set((s) => ({ saved: without(s.saved, id), items: withId(s.items, id) })),
      removeSaved: (id) => set((s) => ({ saved: without(s.saved, id) })),
      clear: () => set({ items: [] }),
      coupon: "WINTER26",
      applyCoupon: (code) => set({ coupon: code.trim().toUpperCase() }),
      removeCoupon: () => set({ coupon: null }),
    }),
    { name: "lumio-cart", version: 1, partialize: (s) => ({ items: s.items, saved: s.saved, coupon: s.coupon }) }
  )
)

export type CartTotals = {
  courses: Course[]
  count: number
  total: number
  original: number
  savings: number
  /** Whole-number percent saved, 0 when the cart is empty */
  percentSaved: number
  totalLabel: string
  originalLabel: string
  savingsLabel: string
}

export function cartTotals(ids: string[]): CartTotals {
  const courses = ids.map(courseById).filter((c): c is Course => Boolean(c))
  const total = courses.reduce((sum, c) => sum + c.price, 0)
  const original = courses.reduce((sum, c) => sum + c.originalPrice, 0)
  const savings = original - total
  return {
    courses,
    count: courses.length,
    total,
    original,
    savings,
    percentSaved: original > 0 ? Math.round((savings / original) * 100) : 0,
    totalLabel: usd(total),
    originalLabel: usd(original),
    savingsLabel: usd(savings),
  }
}

/** Cart courses and totals, recomputed only when the cart changes. */
export function useCartTotals(): CartTotals {
  const items = useCart((s) => s.items)
  return useMemo(() => cartTotals(items), [items])
}

export const useInCart = (id: string) => useCart((s) => s.items.includes(id))
