import { Benefits } from "@/components/home/Benefits"
import { CareerPaths } from "@/components/home/CareerPaths"
import { CategoryGrid } from "@/components/home/CategoryGrid"
import { HomeHero } from "@/components/home/HomeHero"
import { LearnerStories } from "@/components/home/LearnerStories"
import { TeachBand } from "@/components/home/TeachBand"
import { TrendingCourses } from "@/components/home/TrendingCourses"

/** Home (PAGES.md → Home, reference/Main.dc.html). Sections in order. */
export default function Home() {
  return (
    <main>
      <HomeHero />
      <CategoryGrid />
      <TrendingCourses />
      <CareerPaths />
      <Benefits />
      <LearnerStories />
      <TeachBand />
    </main>
  )
}
