import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { WhyArcPaySection } from "@/components/why-arcpay-section"
import { SolutionsSection } from "@/components/solutions-section"
import { MarketSection } from "@/components/market-section"
import { TeamSection } from "@/components/team-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <WhyArcPaySection />
      <SolutionsSection />
      <MarketSection />
      <TeamSection />
      <RoadmapSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
