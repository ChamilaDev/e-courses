import { useState, type MouseEvent, type ReactNode } from "react"
import { Globe } from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { categories } from "@/data/courses"
import { categoryHref } from "@/lib/links"
import { Logo } from "./Logo"
import { LinkedInIcon, YouTubeIcon } from "./SocialIcons"

const languages = ["English", "Español", "Français", "Deutsch", "Português", "日本語"]

/** Footer columns: the first five categories come from data; the rest are company pages the demo doesn't have. */
const explore = categories.slice(0, 5)
const columns: { title: string; links: string[] }[] = [
  { title: "Company", links: ["About us", "Careers", "Blog", "Lumio for Teams"] },
  { title: "Support", links: ["Help center", "Refund policy", "Contact us", "Accessibility"] },
]

const linkClass =
  "rounded-sm text-deep-ink transition-colors outline-none hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

const notInDemo = (e: MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault()
  toast("That page isn’t part of this demo", { description: "Lumio is a front-end prototype." })
}

/** Deep indigo footer (reference/Footer.dc.html). */
export function SiteFooter() {
  const [language, setLanguage] = useState("English")

  return (
    <footer className="bg-deep pt-[72px] pb-9 text-white">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))] lg:gap-10">
          <div className="col-span-2 flex flex-col gap-4 md:col-span-4 lg:col-span-1">
            <Logo tone="inverse" />
            <p className="max-w-[300px] text-deep-ink">
              Practical courses taught by people who do the work. Learn at your own pace, keep access for life.
            </p>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger
                size="sm"
                aria-label="Language"
                className="mt-1.5 h-11 gap-2 border-deep-line-2 bg-transparent px-3.5 text-sm text-deep-text hover:border-deep-ink focus-visible:border-white focus-visible:ring-white/20 data-[size=sm]:h-11 data-[size=sm]:rounded-[10px] [&>svg:last-child]:text-deep-text"
              >
                <Globe className="size-4" aria-hidden="true" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <FooterColumn title="Explore">
            {explore.map((c) => (
              <Link key={c.filter} to={categoryHref(c.filter)} className={linkClass}>
                {c.name}
              </Link>
            ))}
          </FooterColumn>
          {columns.map((col) => (
            <FooterColumn key={col.title} title={col.title}>
              {col.links.map((l) => (
                <a key={l} href="#" onClick={notInDemo} className={linkClass}>
                  {l}
                </a>
              ))}
            </FooterColumn>
          ))}
          <FooterColumn title="Teach">
            <Link to="/#teach" className={linkClass}>
              Become an instructor
            </Link>
            <a href="#" onClick={notInDemo} className={linkClass}>
              Instructor guide
            </a>
            <a href="#" onClick={notInDemo} className={linkClass}>
              Affiliate program
            </a>
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-deep-line pt-6">
          <p className="text-sm text-deep-muted">© 2026 Lumio, Inc. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-6 text-sm">
            {["Terms", "Privacy", "Cookie settings"].map((l) => (
              <a key={l} href="#" onClick={notInDemo} className="rounded-sm text-deep-muted transition-colors outline-none hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex gap-2">
            <SocialLink label="Lumio on LinkedIn">
              <LinkedInIcon className="size-[18px]" />
            </SocialLink>
            <SocialLink label="Lumio on YouTube">
              <YouTubeIcon className="size-[18px]" />
            </SocialLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col items-start gap-2.5">
      <h2 className="mb-1 font-display text-base font-semibold tracking-normal text-white">{title}</h2>
      {children}
    </nav>
  )
}

function SocialLink({ label, children }: { label: string; children: ReactNode }) {
  return (
    <a
      href="#"
      onClick={notInDemo}
      aria-label={label}
      className="grid size-11 place-items-center rounded-lg text-deep-ink transition-colors outline-none hover:bg-deep-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {children}
    </a>
  )
}
