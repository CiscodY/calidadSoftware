"use client"

import { useApp } from "@/lib/context"
import { CheckCircle, AlertCircle, Info } from "lucide-react"

export function Notification() {
  const { notification } = useApp()

  if (!notification) return null

  const config = {
    success: {
      bgColor: "bg-gradient-to-r from-green-400 to-emerald-500",
      icon: CheckCircle,
      textColor: "text-white",
    },
    error: {
      bgColor: "bg-gradient-to-r from-red-400 to-rose-500",
      icon: AlertCircle,
      textColor: "text-white",
    },
    info: {
      bgColor: "bg-gradient-to-r from-blue-400 to-cyan-500",
      icon: Info,
      textColor: "text-white",
    },
  }[notification.type]

  const Icon = config.icon

  return (
    <div
      className={`fixed top-6 left-6 right-6 ${config.bgColor} ${config.textColor} p-4 rounded-2xl shadow-2xl z-50 animate-in fade-in slide-in-from-top flex items-center gap-3 max-w-sm mx-auto`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="font-semibold flex-1">{notification.message}</span>
    </div>
  )
}
