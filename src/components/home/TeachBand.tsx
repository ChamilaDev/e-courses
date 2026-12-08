import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { inView, rise, stagger } from "@/lib/motion"

const stats = [
  { value: "820+", label: "instructors teaching" },
  { value: "12,400", label: "courses published" },
  { value: "140+", label: "countries reached" },
  { value: "Monthly", label: "payouts to your bank" },
]

/** Teach on Lumio deep band (header and footer "Teach" links land on #teach). */
export function TeachBand() {
  return (
    <section id="teach" aria-labelledby="teach-title" className="scroll-mt-6 pb-24">
      <div className="wrap">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-[28px] bg-deep p-7 text-white sm:p-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <span aria-hidden="true" className="pointer-events-none absolute -right-30 -bottom-50 size-[520px] rounded-full border border-deep-ring" />
          <motion.div initial="hidden" whileInView="show" viewport={inView} variants={rise} custom={0} className="relative flex flex-col gap-4">
            <p className="eyebrow text-brand-on-deep">Teach on Lumio</p>
            <h2 id="teach-title" className="text-h1 text-white">
              Share what you know and earn from every enrolment
            </h2>
            <p className="text-[17px] text-deep-ink">Create a course with our free tools, reach learners worldwide, and get paid every month.</p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <Button asChild variant="white" size="lg">
                <Link to="/signup">
                  Start teaching today <ArrowRight data-arrow />
                </Link>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="border-deep-line-2 bg-transparent text-white hover:border-deep-ink hover:bg-deep-2 focus-visible:outline-white"
                onClick={() => toast("“How it works” isn’t part of this demo", { description: "Lumio is a front-end prototype." })}
              >
                How it works
              </Button>
            </div>
          </motion.div>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={stagger(0.06)}
            className="relative grid grid-cols-2 gap-3.5"
          >
            {stats.map((s) => (
              <motion.li key={s.label} variants={rise} custom={0} className="flex flex-col gap-1 rounded-xl bg-deep-2 p-[22px]">
                <span className="font-display text-[26px] font-semibold sm:text-[32px]">{s.value}</span>
                <span className="text-sm text-deep-ink">{s.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
