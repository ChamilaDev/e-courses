import { AppWindow, Award, Code2, Download, FileText, MonitorPlay, type LucideIcon } from "lucide-react"
import type { Course } from "@/data/courses"

/** "This course includes" rows, derived from the course's hours and lecture count. */
export function courseIncludes(course: Course): { icon: LucideIcon; label: string }[] {
  return [
    { icon: MonitorPlay, label: `${course.hours} hours on-demand video` },
    { icon: Code2, label: `${Math.round(course.lectures * 0.2)} coding exercises` },
    { icon: FileText, label: `${Math.round(course.lectures * 0.15)} articles` },
    { icon: Download, label: `${Math.round(course.lectures * 0.38)} downloadable resources` },
    { icon: AppWindow, label: "Access on mobile and TV" },
    { icon: Award, label: "Certificate of completion" },
  ]
}
