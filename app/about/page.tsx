import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Globe, Users, Zap } from "lucide-react"
import Link from "next/link"

const stats = [
  { label: "Years of Experience", value: "25+", icon: Award },
  { label: "Global Locations", value: "50+", icon: Globe },
  { label: "Team Members", value: "2,000+", icon: Users },
  { label: "Live Events Annually", value: "10,000+", icon: Zap },
]

const values = [
  {
    title: "Innovation",
    description: "We continuously push the boundaries of broadcast technology to deliver cutting-edge solutions.",
    icon: Zap,
  },
  {
    title: "Excellence",
    description: "Our commitment to quality ensures every project meets the highest industry standards.",
    icon: Award,
  },
  {
    title: "Collaboration",
    description: "We work closely with our clients to understand their unique needs and deliver tailored solutions.",
    icon: Users,
  },
  {
    title: "Global Reach",
    description: "With locations worldwide, we provide consistent service quality across all markets.",
    icon: Globe,
  },
]

export default function AboutPage() {
  const breadcrumbs = [{ label: "About Us" }]

  return (
    <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
      <PageHeader
        title="About NEP Group"
        description="Leading the broadcast industry with innovative solutions and unparalleled expertise for over 25 years."
        backgroundImage="/about-us-background.png"
      />

      {/* Company Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground mb-4">
                  Founded in 1999, NEP Group has grown from a small broadcast services company to a global leader in
                  media production and technical solutions. We've been at the forefront of industry innovation,
                  consistently delivering exceptional results for the world's most important live events and content
                  productions.
                </p>
                <p className="text-muted-foreground mb-4">
                  Our journey began with a simple mission: to provide reliable, high-quality broadcast services that
                  enable our clients to tell their stories effectively. Today, we continue that mission on a global
                  scale, serving clients across sports, entertainment, news, and corporate communications.
                </p>
                <p className="text-muted-foreground">
                  With a team of over 2,000 professionals and operations in more than 50 locations worldwide, we remain
                  committed to pushing the boundaries of what's possible in broadcast and media production.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/company-history-timeline.png"
                alt="NEP Group company history"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">By the Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="text-center">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-accent">{stat.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These core principles guide everything we do and shape our approach to serving clients worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <CardTitle className="text-xl font-semibold">{value.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground text-pretty">{value.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Work Together?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Discover how our expertise and innovative solutions can help bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                View Our Solutions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
