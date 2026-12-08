import { createCn } from "cn/config"

/** Class merger that knows Lumio's custom type utilities (text-display, text-h1…) are font sizes, not colours. */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "lead"] }],
    },
  },
})

// Money and counts: use usd(), compact() and percentOff() from "@/data/courses".

/** 4.8 */
export const formatRating = (value: number) => value.toFixed(1)

/** "Python for Data Analysis: Pandas, NumPy & Matplotlib" → "Python for Data Analysis" */
export const shortTitle = (title: string) => title.split(":")[0]!.trim()
