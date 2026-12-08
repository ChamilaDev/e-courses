import { Compass } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { categories } from "@/data/courses"
import { categoryHref } from "@/lib/links"
import { pop } from "@/lib/motion"
import { SearchForm } from "./SearchForm"

type NotFoundStateProps = { title: string; description: string }

/** 404 body: message, search and popular categories (unknown routes and unknown course slugs). */
export function NotFoundState({ title, description }: NotFoundStateProps) {
  return (
    <main className="wrap flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <title>{`${title} · Lumio`}</title>
      <motion.div variants={pop} initial="hidden" animate="show" className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <span aria-hidden="true" className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand">
          <Compass className="size-7" />
        </span>
        <p className="eyebrow">Error 404</p>
        <h1 className="text-h1">{title}</h1>
        <p className="text-lead">{description}</p>
        <SearchForm className="mt-2 w-full" />
        <div className="mt-4 flex flex-col items-center gap-3">
          <p className="text-sm font-semibold text-ink-2">Or browse a popular category</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.filter}>
                <Link
                  to={categoryHref(c.filter)}
                  className="inline-flex h-9 items-center rounded-full border border-line-2 bg-surface px-3.5 text-sm font-medium text-ink-2 outline-none transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </main>
  )
}
