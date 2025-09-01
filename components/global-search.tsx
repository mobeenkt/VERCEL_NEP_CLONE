"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { SearchBar } from "@/components/search-bar"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Settings, Users, FileText } from "lucide-react"

interface SearchResult {
  id: string
  title: string
  description: string
  type: "solution" | "team" | "resource"
  slug?: string
  href: string
}

interface GlobalSearchProps {
  className?: string
}

export function GlobalSearch({ className = "" }: GlobalSearchProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const supabase = createClient()

  useEffect(() => {
    const searchContent = async () => {
      if (!query.trim()) {
        setResults([])
        setShowResults(false)
        return
      }

      setIsLoading(true)
      const searchTerm = query.toLowerCase()

      try {
        // Search solutions
        const { data: solutions } = await supabase
          .from("solutions")
          .select("id, title, description, slug")
          .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
          .limit(3)

        // Search team members
        const { data: team } = await supabase
          .from("team_members")
          .select("id, name, position, bio")
          .or(`name.ilike.%${searchTerm}%,position.ilike.%${searchTerm}%,bio.ilike.%${searchTerm}%`)
          .limit(3)

        // Search resources
        const { data: resources } = await supabase
          .from("resources")
          .select("id, title, description, slug")
          .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
          .limit(3)

        const searchResults: SearchResult[] = [
          ...(solutions || []).map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            type: "solution" as const,
            slug: item.slug,
            href: `/solutions/${item.slug}`,
          })),
          ...(team || []).map((item) => ({
            id: item.id,
            title: item.name,
            description: item.position + (item.bio ? ` - ${item.bio.substring(0, 100)}...` : ""),
            type: "team" as const,
            href: "/team",
          })),
          ...(resources || []).map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            type: "resource" as const,
            slug: item.slug,
            href: `/resources/${item.slug}`,
          })),
        ]

        setResults(searchResults)
        setShowResults(true)
      } catch (error) {
        console.error("Search error:", error)
      } finally {
        setIsLoading(false)
      }
    }

    const debounceTimer = setTimeout(searchContent, 300)
    return () => clearTimeout(debounceTimer)
  }, [query, supabase])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "solution":
        return Settings
      case "team":
        return Users
      case "resource":
        return FileText
      default:
        return FileText
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "solution":
        return "Solution"
      case "team":
        return "Team"
      case "resource":
        return "Resource"
      default:
        return "Content"
    }
  }

  return (
    <div className={`relative ${className}`}>
      <SearchBar placeholder="Search solutions, team, resources..." onSearch={setQuery} className="w-full" />

      {showResults && (
        <div className="absolute top-full left-0 right-0 z-50 mt-2 bg-card border rounded-md shadow-lg max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent mx-auto mb-2"></div>
              <p className="text-sm text-muted-foreground">Searching...</p>
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              {results.map((result) => {
                const Icon = getTypeIcon(result.type)
                return (
                  <Link
                    key={result.id}
                    href={result.href}
                    className="block p-3 hover:bg-muted rounded-md transition-colors"
                    onClick={() => setShowResults(false)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-accent/10 rounded-md flex items-center justify-center flex-shrink-0">
                        <Icon className="h-4 w-4 text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-sm truncate">{result.title}</h4>
                          <Badge variant="secondary" className="text-xs">
                            {getTypeBadge(result.type)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">{result.description}</p>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="p-4 text-center">
              <p className="text-sm text-muted-foreground">No results found for "{query}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
