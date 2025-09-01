"use client"

import { Button } from "@/components/ui/button"

interface FilterTab {
  id: string
  label: string
  count?: number
}

interface FilterTabsProps {
  tabs: FilterTab[]
  activeTab: string
  onTabChange: (tabId: string) => void
  className?: string
}

export function FilterTabs({ tabs, activeTab, onTabChange, className = "" }: FilterTabsProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? "default" : "outline"}
          size="sm"
          onClick={() => onTabChange(tab.id)}
          className={
            activeTab === tab.id
              ? "bg-accent hover:bg-accent/90 text-accent-foreground"
              : "bg-transparent hover:bg-muted"
          }
        >
          {tab.label}
          {tab.count !== undefined && <span className="ml-2 text-xs opacity-70">({tab.count})</span>}
        </Button>
      ))}
    </div>
  )
}
