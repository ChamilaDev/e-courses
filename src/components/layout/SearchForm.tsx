import { useId, type FormEvent } from "react"
import { Search } from "lucide-react"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { emptyFilters, toParams } from "@/lib/catalog-filters"
import { cn } from "@/lib/utils"

type SearchFormProps = {
  className?: string
  /** Called after navigating (the mobile menu closes itself) */
  onSearch?: () => void
  placeholder?: string
}

/** Pill search (46px, indigo focus ring, inner "Search" pill). Submits to /courses?q=… */
export function SearchForm({ className, onSearch, placeholder = "What do you want to learn?" }: SearchFormProps) {
  const id = useId()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  // keep the box in step with the catalog's query; remounts when it changes
  const current = pathname === "/courses" ? (params.get("q") ?? "") : ""

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim()
    const search = toParams({ ...emptyFilters, q }).toString()
    navigate(search ? `/courses?${search}` : "/courses")
    onSearch?.()
  }

  return (
    <form
      key={current}
      role="search"
      onSubmit={submit}
      className={cn(
        "flex h-[46px] min-w-0 items-center gap-2.5 rounded-full border border-line-2 bg-surface pr-1.5 pl-[18px]",
        "transition-[border-color,box-shadow] duration-200 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand-soft",
        className
      )}
    >
      <Search className="size-[18px] shrink-0 text-ink-3" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">
        Search courses
      </label>
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={current}
        placeholder={placeholder}
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="h-9 shrink-0 cursor-pointer rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        Search
      </button>
    </form>
  )
}
