import { Award, Hammer, Infinity as InfinityIcon, RotateCcw, type LucideIcon } from "lucide-react"
import { motion } from "motion/react"
import { inView, rise, stagger } from "@/lib/motion"

const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: InfinityIcon, title: "Lifetime access", text: "Buy once, learn forever, including every future update." },
  { icon: Hammer, title: "Learn by building", text: "Every course ends with real projects for your portfolio." },
  { icon: Award, title: "Certificates", text: "Share a certificate of completion on LinkedIn." },
  { icon: RotateCcw, title: "30-day refund", text: "Not for you? Get your money back, no questions asked." },
]

/** Benefits strip on brand-soft. */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="pb-24">
      <h2 id="benefits-title" className="sr-only">
        Why learn with Lumio
      </h2>
      <div className="wrap">
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.06)}
          className="grid grid-cols-1 gap-8 rounded-2xl bg-brand-soft p-7 min-[480px]:grid-cols-2 sm:p-10 lg:grid-cols-4"
        >
          {benefits.map(({ icon: Icon, title, text }) => (
            <motion.li key={title} variants={rise} custom={0} className="flex flex-col gap-3">
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-[14px] bg-surface text-brand">
                <Icon className="size-[22px]" />
              </span>
              <h3 className="font-display text-base font-semibold">{title}</h3>
              <p className="text-sm text-ink-2">{text}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
