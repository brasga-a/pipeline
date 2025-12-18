"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ModeToggleSwitch() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = resolvedTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  if (!mounted) {
    return (
      <div className="flex items-center gap-2 w-full">
        <Sun className="size-4" />
        <span className="flex-1">Light mode</span>
      </div>
    )
  }

  return (
    <div
      className="flex items-center gap-2 w-full cursor-pointer"
      onClick={toggleTheme}
    >
      {isDark ? (
        <Moon className="size-4" />
      ) : (
        <Sun className="size-4" />
      )}
      <span className="flex-1">{isDark ? "Dark mode" : "Light mode"}</span>
    </div>
  )
}
