import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import FeaturedProjects from '@/components/sections/FeaturedProjects'
import ExperienceTimeline from '@/components/sections/ExperienceTimeline'
import CoreExpertise from '@/components/sections/CoreExpertise'
import GitHubActivity from '@/components/sections/GitHubActivity'
import Contact from '@/components/sections/Contact'
import Navbar from '@/components/layout/Navbar'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <ExperienceTimeline />
      <CoreExpertise />
      <GitHubActivity />
      <Contact />
    </main>
  )
}
