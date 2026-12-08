import { useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import type { Course } from "@/data/courses"
import { useCart } from "@/store/cart"

/** Add a course to the cart and show the "Go to cart" toast (CLAUDE.md → Cart). */
export function useAddToCart() {
  const add = useCart((s) => s.add)
  const navigate = useNavigate()

  return useCallback(
    (course: Course) => {
      add(course.id)
      toast.success("Added to cart", {
        description: course.title,
        action: { label: "Go to cart", onClick: () => navigate("/cart") },
      })
    },
    [add, navigate]
  )
}
