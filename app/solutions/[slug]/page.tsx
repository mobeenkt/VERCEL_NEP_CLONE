import { createClient } from "@/lib/supabase/server"
import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle, Podcast as Broadcast, Satellite, Settings, Monitor, Film, Wifi } from "lucide-react"

const iconMap = {
  "broadcast-services": Broadcast,
  "remote-production": Satellite,
  "systems-integration": Settings,
  "equipment-rental": Monitor,
  "post-production": Film,
  "streaming-solutions": Wifi,
}

const solutionFeatures = {
  "broadcast-services": [
    "Live event production and coverage",
    "Multi-camera studio productions",
    "Technical crew and equipment",
    "Real-time graphics and effects",
    "Audio mixing and engineering",
    "24/7 technical support",
  ],
  "remote-production": [
    "Cloud-based production workflows",
    "Remote camera control systems",
    "Low-latency video transmission",
    "Centralized production facilities",
    "Cost-effective operations",
    "Global reach capabilities",
  ],
  "systems-integration": [
    "Custom broadcast facility design",
    "Equipment installation and setup",
    "Network infrastructure planning",
    "Workflow optimization",
    "Training and documentation",
    "Ongoing maintenance support",
  ],
  "equipment-rental": [
    "Professional broadcast cameras",
    "Audio recording equipment",
    "Lighting and grip gear",
    "Transmission and uplink services",
    "Technical support included",
    "Flexible rental terms",
  ],
  "post-production": [
    "Video editing and finishing",
    "Color correction and grading",
    "Audio post-production",
    "Motion graphics and animation",
    "Format conversion and delivery",
    "Archive and asset management",
  ],
  "streaming-solutions": [
    "Live streaming platforms",
    "Multi-platform distribution",
    "Interactive viewer features",
    "Analytics and reporting",
    "Content delivery networks",
    "Monetization options",
  ],
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: solution, error } = await supabase.from("solutions").select("*").eq("slug", slug).single()

  if (error || !solution) {
    notFound()
  }

  const IconComponent = iconMap[solution.slug as keyof typeof iconMap] || Settings
  const features = solutionFeatures[solution.slug as keyof typeof solutionFeatures] || []

  const breadcrumbs = [{ label: "Solutions", href: "/solutions" }, { label: solution.title }]

  return (
    <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
      <PageHeader
        title={solution.title}
        description={solution.description}
        backgroundImage="/professional-broadcast-studio-equipment.png"
      >
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link href="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/solutions">
            <Button size="lg" variant="outline">
              View All Solutions
            </Button>
          </Link>
        </div>
      </PageHeader>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{solution.title}</h2>
                  {solution.featured && (
                    <Badge variant="secondary" className="bg-accent/10 text-accent mt-2">
                      Featured Solution
                    </Badge>
                  )}
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {solution.content || solution.description}
                </p>

                <h3 className="text-xl font-semibold text-foreground mb-6">Key Features & Capabilities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Ready to Get Started?</CardTitle>
                  <CardDescription>
                    Contact our team to discuss your specific requirements and get a customized solution.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Link href="/contact" className="block">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      Request Quote
                    </Button>
                  </Link>
                  <Link href="/contact" className="block">
                    <Button variant="outline" className="w-full bg-transparent">
                      Schedule Consultation
                    </Button>
                  </Link>
                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground mb-2">Need immediate assistance?</p>
                    <p className="text-sm font-medium">Call: +1 (555) 123-4567</p>
                    <p className="text-sm font-medium">Email: solutions@nepgroup.com</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Related Solutions</h2>
          <RelatedSolutions currentSlug={solution.slug} />
        </div>
      </section>
    </PageLayout>
  )
}

async function RelatedSolutions({ currentSlug }: { currentSlug: string }) {
  const supabase = await createClient()

  const { data: solutions } = await supabase.from("solutions").select("*").neq("slug", currentSlug).limit(3)

  if (!solutions || solutions.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {solutions.map((solution) => {
        const IconComponent = iconMap[solution.slug as keyof typeof iconMap] || Settings
        return (
          <Card key={solution.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="pb-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <IconComponent className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-lg font-semibold group-hover:text-accent transition-colors">
                {solution.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-muted-foreground mb-4 text-pretty">
                {solution.description}
              </CardDescription>
              <Link href={`/solutions/${solution.slug}`}>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-accent hover:text-accent-foreground hover:bg-accent"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
