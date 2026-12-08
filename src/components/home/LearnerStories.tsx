import { motion } from "motion/react"
import { Stars } from "@/components/course/Stars"
import { Avatar } from "@/components/ui/avatar"
import { SectionHeader } from "@/components/ui/section-header"
import { testimonials } from "@/data/courses"
import { inView, rise, stagger } from "@/lib/motion"

/** Learner stories: 3 testimonial cards. */
export function LearnerStories() {
  return (
    <section aria-labelledby="stories-title" className="pb-24">
      <div className="wrap">
        <SectionHeader id="stories-title" eyebrow="Learner stories" title="What learners say" className="mb-7" />
        <motion.ul initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.06)} className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <motion.li key={t.name} variants={rise} custom={0} className="h-full">
              <figure className="flex h-full flex-col gap-[18px] rounded-xl border border-line bg-surface p-7 shadow-xs">
                <span role="img" aria-label="5 out of 5 stars">
                  <Stars value={5} size={16} />
                </span>
                <blockquote className="text-[16.5px] leading-relaxed text-ink">“{t.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  <Avatar initials={t.initials} bg={t.bg} fg={t.fg} size={44} />
                  <span className="flex flex-col">
                    <b className="text-sm font-bold">{t.name}</b>
                    <span className="text-[12.5px] text-ink-3">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
