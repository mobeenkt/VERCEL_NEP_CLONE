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
import { ArrowRight, FileText, Newspaper, BookOpen, Award } from "lucide-react"

const typeIcons = {
  news: Newspaper,
  article: FileText,
  case_study: Award,
  whitepaper: BookOpen,
}

const typeLabels = {
  news: "News",
  article: "Article",
  case_study: "Case Study",
  whitepaper: "Whitepaper",
}

interface Resource {
  id: string
  title: string
  description: string
  content: string | null
  type: string
  image_url: string | null
  slug: string
  published_at: string
  created_at: string
}

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([])
  const [filteredResources, setFilteredResources] = useState<Resource[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  const supabase = createClient()

  useEffect(() => {
    const fetchResources = async () => {
      const { data, error } = await supabase.from("resources").select("*").order("published_at", { ascending: false })

      if (error) {
        console.error("Error fetching resources:", error)
      } else {
        setResources(data || [])
        setFilteredResources(data || [])
      }
      setIsLoading(false)
    }

    fetchResources()
  }, [supabase])

  useEffect(() => {
    let filtered = resources

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (resource) =>
          resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply type filter
    if (activeFilter !== "all") {
      filtered = filtered.filter((resource) => resource.type === activeFilter)
    }

    setFilteredResources(filtered)
  }, [resources, searchQuery, activeFilter])

  const filterTabs = [
    { id: "all", label: "All Resources", count: resources.length },
    { id: "news", label: "News", count: resources.filter((r) => r.type === "news").length },
    { id: "article", label: "Articles", count: resources.filter((r) => r.type === "article").length },
    { id: "case_study", label: "Case Studies", count: resources.filter((r) => r.type === "case_study").length },
    { id: "whitepaper", label: "Whitepapers", count: resources.filter((r) => r.type === "whitepaper").length },
  ]

  const breadcrumbs = [{ label: "Resources" }]

  if (isLoading) {
    return (
      <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
        <PageHeader title="Resources" description="Loading resources..." />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading resources...</p>
          </div>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
      <PageHeader
        title="Resources"
        description="Stay informed with the latest news, insights, and case studies from the broadcast industry."
        backgroundImage="/resources-background.png"
      />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filter Controls */}
          <div className="mb-8 space-y-4">
            <SearchBar placeholder="Search resources..." onSearch={setSearchQuery} className="max-w-md" />
            <FilterTabs tabs={filterTabs} activeTab={activeFilter} onTabChange={setActiveFilter} />
          </div>

          {/* Results */}
          {filteredResources.length > 0 ? (
            <>
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Showing {filteredResources.length} of {resources.length} resources
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.map((resource) => {
                  const IconComponent = typeIcons[resource.type as keyof typeof typeIcons] || FileText
                  return (
                    <Card
                      key={resource.id}
                      className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                            <IconComponent className="h-6 w-6 text-accent" />
                          </div>
                          <Badge variant="secondary" className="bg-muted text-muted-foreground">
                            {typeLabels[resource.type as keyof typeof typeLabels]}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-semibold group-hover:text-accent transition-colors">
                          {resource.title}
                        </CardTitle>
                        <CardDescription className="text-sm text-muted-foreground">
                          {new Date(resource.published_at).toLocaleDateString()}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-muted-foreground mb-6 text-pretty">
                          {resource.description}
                        </CardDescription>
                        <Link href={`/resources/${resource.slug}`}>
                          <Button
                            variant="ghost"
                            className="w-full justify-between text-accent hover:text-accent-foreground hover:bg-accent"
                          >
                            Read More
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
                {searchQuery ? `No resources found for "${searchQuery}"` : "No resources available at the moment."}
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
    </PageLayout>
  )
}
