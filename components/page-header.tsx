import type { ReactNode } from "react"

interface PageHeaderProps {
  title: string
  description?: string
  children?: ReactNode
  backgroundImage?: string
}

export function PageHeader({ title, description, children, backgroundImage }: PageHeaderProps) {
  return (
    <section className="relative py-24 bg-muted/30 overflow-hidden">
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img src={backgroundImage || "/placeholder.svg"} alt="" className="w-full h-full object-cover opacity-20" />
        </div>
      )}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">{title}</h1>
          {description && (
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}
