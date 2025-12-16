"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle2, AlertCircle, Info, GitPullRequest } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Notification {
  id: string
  type: "success" | "error" | "info" | "pr"
  message: string
  timestamp: Date
}

export function NotificationBanner() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "success",
      message: "✅ PR merged in acme/api-gateway - Fixed dependency mismatch",
      timestamp: new Date(),
    },
  ])

  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications((prev) => [
        ...prev,
        {
          id: "2",
          type: "pr",
          message: "🚀 New auto-PR created in acme/frontend - Updated test configuration",
          timestamp: new Date(),
        },
      ])
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  if (notifications.length === 0) return null

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-4 h-4" />
      case "error":
        return <AlertCircle className="w-4 h-4" />
      case "pr":
        return <GitPullRequest className="w-4 h-4" />
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const getStyles = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-50 border-green-200 text-green-800"
      case "error":
        return "bg-red-50 border-red-200 text-red-800"
      case "pr":
        return "bg-blue-50 border-blue-200 text-blue-800"
      default:
        return "bg-gray-50 border-gray-200 text-gray-800"
    }
  }

  return (
    <div className="border-b bg-white">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={`px-4 py-3 border-b ${getStyles(notification.type)}`}>
              <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {getIcon(notification.type)}
                  <p className="text-sm font-medium truncate">{notification.message}</p>
                  <span className="text-xs opacity-70 whitespace-nowrap">
                    {notification.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 flex-shrink-0"
                  onClick={() => dismissNotification(notification.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
