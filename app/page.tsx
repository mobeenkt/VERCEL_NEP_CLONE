import { HeroSection } from "@/components/hero-section"
import { ServicesOverview } from "@/components/services-overview"
import { PageLayout } from "@/components/page-layout"

export default function HomePage() {
  return (
    <PageLayout>
      <HeroSection />
      <ServicesOverview />
    </PageLayout>
  )
}
