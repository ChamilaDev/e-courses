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
  /** lg: 60px hero search */
  size?: "md" | "lg"
}

/** Pill search (46px, indigo focus ring, inner "Search" pill). Submits to /courses?q=… */
export function SearchForm({ className, onSearch, placeholder = "What do you want to learn?", size = "md" }: SearchFormProps) {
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
        "flex min-w-0 items-center gap-2.5 rounded-full border border-line-2 bg-surface pr-1.5",
        size === "lg" ? "h-[60px] pr-[7px] pl-[22px] shadow-xs" : "h-[46px] pl-[18px]",
        "transition-[border-color,box-shadow] duration-200 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand-soft",
        className
      )}
    >
      <Search className={cn("shrink-0 text-ink-3", size === "lg" ? "size-5" : "size-[18px]")} aria-hidden="true" />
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
        className={cn("min-w-0 flex-1 bg-transparent text-ink", size === "lg" ? "text-base" : "text-[15px]",
          "outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden")}
      />
      <button
        type="submit"
        className={cn("shrink-0 cursor-pointer rounded-full bg-brand font-semibold text-white", size === "lg" ? "h-[46px] px-[22px] text-[15px]" : "h-9 px-4 text-sm",
          "transition-[background-color,box-shadow] hover:bg-brand-hover hover:shadow-[0_8px_20px_-8px_rgb(79_70_229/0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand")}
      >
        Search
      </button>
    </form>
  )
}
