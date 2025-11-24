"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import type { Screen, Notification } from "./types"

interface AppContextType {
  currentScreen: Screen
  navigateTo: (screen: Screen) => void
  notification: Notification | null
  showNotification: (message: string, type?: "success" | "error" | "info") => void
  clearNotification: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login")
  const [notification, setNotification] = useState<Notification | null>(null)

  const navigateTo = useCallback((screen: Screen) => {
    setCurrentScreen(screen)
  }, [])

  const showNotification = useCallback(
    (message: string, type: "success" | "error" | "info" = "success") => {
      const id = Math.random().toString(36)
      setNotification({ id, message, type })
      setTimeout(() => setNotification(null), 3000)
    },
    []
  )

  const clearNotification = useCallback(() => {
    setNotification(null)
  }, [])

  // ⬇⬇⬇ FALTABA ESTE RETURN
  return (
    <AppContext.Provider
      value={{
        currentScreen,
        navigateTo,
        notification,
        showNotification,
        clearNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within AppProvider")
  }
  return context
}
