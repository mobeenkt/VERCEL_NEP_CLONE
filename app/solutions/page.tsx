"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import { SearchBar } from "@/components/search-bar"
import { FilterTabs } from "@/components/filter-tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Podcast as Broadcast, Satellite, Settings, Monitor, Film, Wifi } from "lucide-react"

const iconMap = {
  "broadcast-services": Broadcast,
  "remote-production": Satellite,
  "systems-integration": Settings,
  "equipment-rental": Monitor,
  "post-production": Film,
  "streaming-solutions": Wifi,
}

interface Solution {
  id: string
  title: string
  description: string
  slug: string
  featured: boolean
  content: string | null
  created_at: string
}

export default function SolutionsPage() {
  const [solutions, setSolutions] = useState<Solution[]>([])
  const [filteredSolutions, setFilteredSolutions] = useState<Solution[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  const supabase = createClient()

  useEffect(() => {
    const fetchSolutions = async () => {
      const { data, error } = await supabase
        .from("solutions")
        .select("*")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: true })

      if (error) {
        console.error("Error fetching solutions:", error)
      } else {
        setSolutions(data || [])
        setFilteredSolutions(data || [])
      }
      setIsLoading(false)
    }

    fetchSolutions()
  }, [supabase])

  useEffect(() => {
    let filtered = solutions

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (solution) =>
          solution.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          solution.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply category filter
    if (activeFilter === "featured") {
      filtered = filtered.filter((solution) => solution.featured)
    }

    setFilteredSolutions(filtered)
  }, [solutions, searchQuery, activeFilter])

  const filterTabs = [
    { id: "all", label: "All Solutions", count: solutions.length },
    { id: "featured", label: "Featured", count: solutions.filter((s) => s.featured).length },
  ]

  const breadcrumbs = [{ label: "Solutions" }]

  if (isLoading) {
    return (
      <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
        <PageHeader title="Our Solutions" description="Loading solutions..." />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading solutions...</p>
          </div>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
      <PageHeader
        title="Our Solutions"
        description="Comprehensive broadcast and media production solutions designed to power your most important content and live events."
        backgroundImage="/broadcast-equipment-and-technology.png"
      />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filter Controls */}
          <div className="mb-8 space-y-4">
            <SearchBar placeholder="Search solutions..." onSearch={setSearchQuery} className="max-w-md" />
            <FilterTabs tabs={filterTabs} activeTab={activeFilter} onTabChange={setActiveFilter} />
          </div>

          {/* Results */}
          {filteredSolutions.length > 0 ? (
            <>
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Showing {filteredSolutions.length} of {solutions.length} solutions
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredSolutions.map((solution) => {
                  const IconComponent = iconMap[solution.slug as keyof typeof iconMap] || Settings
                  return (
                    <Card
                      key={solution.id}
                      className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                            <IconComponent className="h-6 w-6 text-accent" />
                          </div>
                          {solution.featured && (
                            <Badge variant="secondary" className="bg-accent/10 text-accent">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl font-semibold group-hover:text-accent transition-colors">
                          {solution.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-muted-foreground mb-6 text-pretty">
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
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">
                {searchQuery ? `No solutions found for "${searchQuery}"` : "No solutions available at the moment."}
              </p>
              {searchQuery && (
                <Button variant="outline" onClick={() => setSearchQuery("")}>
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Need a Custom Solution?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team of experts can design and implement tailored solutions to meet your specific broadcast and
            production requirements.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
