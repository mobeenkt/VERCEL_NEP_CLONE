import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Podcast as Broadcast, Satellite, Settings, Monitor } from "lucide-react"

const services = [
  {
    icon: Broadcast,
    title: "Broadcast Services",
    description: "Comprehensive broadcast production and technical services for live events and studio productions.",
    href: "/solutions/broadcast-services",
  },
  {
    icon: Satellite,
    title: "Remote Production",
    description: "Cutting-edge remote production solutions that reduce costs while maintaining quality.",
    href: "/solutions/remote-production",
  },
  {
    icon: Settings,
    title: "Systems Integration",
    description: "Custom-designed technical systems and infrastructure for broadcast facilities.",
    href: "/solutions/systems-integration",
  },
  {
    icon: Monitor,
    title: "Streaming Solutions",
    description: "End-to-end streaming and digital distribution services for modern audiences.",
    href: "/solutions/streaming-solutions",
  },
]

export function ServicesOverview() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Core Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            From concept to delivery, we provide end-to-end solutions that power the world's most important live events
            and content productions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-muted-foreground mb-4 text-pretty">
                    {service.description}
                  </CardDescription>
                  <Button variant="ghost" className="text-accent hover:text-accent-foreground hover:bg-accent">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
