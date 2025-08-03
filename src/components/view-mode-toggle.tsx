'use client'

import { Grid3X3, List, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ViewModeToggleProps {
  viewMode: "grid" | "list" | "compact"
  onViewModeChange: (mode: "grid" | "list" | "compact") => void
}

export function ViewModeToggle({ viewMode, onViewModeChange }: ViewModeToggleProps) {
  return (
    <div className="flex items-center border rounded-lg p-1 bg-background">
      <Button
        variant={viewMode === "grid" ? "secondary" : "ghost"}
        size="sm"
        onClick={() => onViewModeChange("grid")}
        className="h-8 w-8 p-0"
        title="Vue grille"
      >
        <Grid3X3 className="h-4 w-4" />
      </Button>
      <Button
        variant={viewMode === "list" ? "secondary" : "ghost"}
        size="sm"
        onClick={() => onViewModeChange("list")}
        className="h-8 w-8 p-0"
        title="Vue liste"
      >
        <List className="h-4 w-4" />
      </Button>
      <Button
        variant={viewMode === "compact" ? "secondary" : "ghost"}
        size="sm"
        onClick={() => onViewModeChange("compact")}
        className="h-8 w-8 p-0"
        title="Vue compacte"
      >
        <LayoutGrid className="h-4 w-4" />
      </Button>
    </div>
  )
}
