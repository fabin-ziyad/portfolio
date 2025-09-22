import { Navigation } from "./components/navigation"
import { HeroSection } from "./components/sections/hero-section"
import { SkillsSection } from "./components/sections/skills-section"
import { ProjectsSection } from "./components/sections/projects-section"
import { ExperienceSection } from "./components/sections/experience-section"
import { EducationSection } from "./components/sections/education-section"
import { ContactSection } from "./components/sections/contact-section"
import { BlogSection } from "./components/sections/blog-section"
import { Footer } from "./components/footer"
import { MouseLensEffect } from "./components/mouse-lens-effect"
import { AnimatedBackground } from "./components/animated-background"

function App() {
  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />
      <MouseLensEffect />

      <main className="relative z-10">
        <Navigation />
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
        <BlogSection />
        <Footer />
      </main>
    </div>
  )
}

export default App
