import type { ReactNode } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageLayoutProps {
  children: ReactNode
  breadcrumbs?: BreadcrumbItem[]
  showBreadcrumbs?: boolean
}

export function PageLayout({ children, breadcrumbs = [], showBreadcrumbs = false }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {showBreadcrumbs && breadcrumbs.length > 0 && (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <BreadcrumbNav items={breadcrumbs} />
          </div>
        )}
        {children}
      </main>

      <Footer />
    </div>
  )
}
