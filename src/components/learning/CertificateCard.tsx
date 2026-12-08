import { Award, Download } from "lucide-react"
import { toast } from "sonner"
import { LinkedInIcon } from "@/components/layout/SocialIcons"
import { Button } from "@/components/ui/button"
import type { Course } from "@/data/courses"

const notInDemo = () => toast("Certificates aren’t part of this demo", { description: "Lumio is a front-end prototype." })

/** Completed course certificate: mini certificate preview, title, hours, Download PDF / Add to LinkedIn. */
export function CertificateCard({ course }: { course: Course }) {
  return (
    <article className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6 shadow-xs sm:flex-row sm:items-center">
      <div
        aria-hidden="true"
        className="flex aspect-[4/3] w-[140px] shrink-0 flex-col justify-between rounded-[10px] border border-line bg-surface p-3 shadow-xs"
      >
        <Award className="size-[22px] text-brand" />
        <div className="flex flex-col gap-1">
          <span className="h-[5px] w-4/5 rounded-full bg-line-2" />
          <span className="h-[5px] w-[55%] rounded-full bg-line" />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        <h3 className="font-display text-lg font-semibold">{course.title}</h3>
        <span className="text-sm text-ink-3">Completed · {course.hours} hours</span>
        <div className="mt-1.5 flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={notInDemo}>
            <Download aria-hidden="true" /> Download PDF
          </Button>
          <Button variant="ghost" size="sm" onClick={notInDemo}>
            <LinkedInIcon className="size-4" /> Add to LinkedIn
          </Button>
        </div>
      </div>
    </article>
  )
}
