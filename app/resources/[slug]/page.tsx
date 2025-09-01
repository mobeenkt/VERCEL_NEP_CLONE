import { createClient } from "@/lib/supabase/server"
import { PageLayout } from "@/components/page-layout"
import { PageHeader } from "@/components/page-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, FileText, Newspaper, BookOpen, Award } from "lucide-react"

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

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: resource, error } = await supabase.from("resources").select("*").eq("slug", slug).single()

  if (error || !resource) {
    notFound()
  }

  const IconComponent = typeIcons[resource.type as keyof typeof typeIcons] || FileText

  const breadcrumbs = [{ label: "Resources", href: "/resources" }, { label: resource.title }]

  return (
    <PageLayout breadcrumbs={breadcrumbs} showBreadcrumbs>
      <PageHeader title={resource.title} backgroundImage="/resources-detail-background.png">
        <div className="flex items-center justify-center gap-4 mt-6">
          <Badge className="bg-accent/10 text-accent">
            <IconComponent className="h-4 w-4 mr-2" />
            {typeLabels[resource.type as keyof typeof typeLabels]}
          </Badge>
          <div className="flex items-center text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            {new Date(resource.published_at).toLocaleDateString()}
          </div>
        </div>
      </PageHeader>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Link href="/resources">
                <Button variant="ghost" className="text-accent hover:bg-accent/10">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Resources
                </Button>
              </Link>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">{resource.description}</p>

              {resource.content ? (
                <div className="text-foreground leading-relaxed whitespace-pre-wrap">{resource.content}</div>
              ) : (
                <p className="text-muted-foreground">Full content coming soon...</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
