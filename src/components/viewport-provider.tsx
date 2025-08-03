'use client'

import { createContext, useContext, useEffect, useState } from "react"

type ViewportMode = "mobile" | "tablet" | "desktop" | "custom"

interface ViewportContextType {
  viewportMode: ViewportMode
  customWidth: number
  setViewportMode: (mode: ViewportMode) => void
  setCustomWidth: (width: number) => void
}

const ViewportContext = createContext<ViewportContextType | undefined>(undefined)

export function ViewportProvider({ children }: { children: React.ReactNode }) {
  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop")
  const [customWidth, setCustomWidth] = useState(800)

  // Persister l'état dans le localStorage
  useEffect(() => {
    const saved = localStorage.getItem("blocklumen-viewport-mode")
    if (saved) {
      setViewportMode(saved as ViewportMode)
    }

    const savedWidth = localStorage.getItem("blocklumen-custom-width")
    if (savedWidth) {
      setCustomWidth(parseInt(savedWidth))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("blocklumen-viewport-mode", viewportMode)
  }, [viewportMode])

  useEffect(() => {
    localStorage.setItem("blocklumen-custom-width", customWidth.toString())
  }, [customWidth])

  return (
    <ViewportContext.Provider
      value={{
        viewportMode,
        customWidth,
        setViewportMode,
        setCustomWidth,
      }}
    >
      {children}
    </ViewportContext.Provider>
  )
}

export const useViewport = () => {
  const context = useContext(ViewportContext)
  if (context === undefined) {
    throw new Error("useViewport must be used within a ViewportProvider")
  }
  return context
}
