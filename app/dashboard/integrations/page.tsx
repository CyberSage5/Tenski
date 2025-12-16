"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { MessageSquare, Mail, Send, Phone, CheckCircle2, Clock } from "lucide-react"
import { getUser } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

interface Integration {
  id: string
  name: string
  description: string
  icon: any
  iconBg: string
  iconColor: string
  status: "active" | "inactive" | "coming_soon"
  category: string
}

const integrations: Integration[] = [
  {
    id: "slack",
    name: "Slack",
    description: "Get real-time notifications in your Slack channels when failures occur and fixes are ready",
    icon: MessageSquare,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    status: "active",
    category: "Communication",
  },
  {
    id: "discord",
    name: "Discord",
    description: "Receive instant alerts in Discord servers with detailed failure analysis and fix summaries",
    icon: Send,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    status: "coming_soon",
    category: "Communication",
  },
  {
    id: "email",
    name: "Email",
    description: "Traditional email notifications with customizable frequency and digest options",
    icon: Mail,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    status: "inactive",
    category: "Communication",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Get instant WhatsApp messages for critical failures and important updates",
    icon: Phone,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    status: "coming_soon",
    category: "Communication",
  },
]

export default function IntegrationsPage() {
  const user = getUser()
  const { toast } = useToast()
  const [connectedIntegrations, setConnectedIntegrations] = useState<string[]>(["slack"])

  const handleToggle = (id: string, currentStatus: string) => {
    if (currentStatus === "coming_soon") {
      toast({
        title: "Coming Soon 🚀",
        description: "This integration is currently in development. Stay tuned!",
      })
      return
    }

    if (connectedIntegrations.includes(id)) {
      setConnectedIntegrations((prev) => prev.filter((i) => i !== id))
      toast({
        title: "Integration Disconnected",
        description: `Successfully disconnected from ${integrations.find((i) => i.id === id)?.name}`,
      })
    } else {
      setConnectedIntegrations((prev) => [...prev, id])
      toast({
        title: "Integration Connected ✅",
        description: `Successfully connected to ${integrations.find((i) => i.id === id)?.name}`,
      })
    }
  }

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Integrations 🔌</h1>
          <p className="text-gray-600">
            Connect Tenski with your favorite tools to get notified about failures and fixes
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-sm">
            {connectedIntegrations.length} Connected
          </Badge>
          <Badge variant="outline" className="text-sm">
            {integrations.filter((i) => i.status === "coming_soon").length} Coming Soon
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {integrations.map((integration, idx) => {
            const isConnected = connectedIntegrations.includes(integration.id)
            const isComingSoon = integration.status === "coming_soon"

            return (
              <motion.div
                key={integration.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  className={`p-6 hover:shadow-lg transition-all ${
                    isConnected
                      ? "border-2 border-green-200 bg-green-50/50"
                      : isComingSoon
                        ? "border-2 border-gray-200 bg-gray-50/50 opacity-75"
                        : "border-2 hover:border-blue-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`w-14 h-14 rounded-xl ${integration.iconBg} flex items-center justify-center`}>
                        <integration.icon className={`w-7 h-7 ${integration.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{integration.name}</h3>
                          {isConnected && (
                            <Badge className="bg-green-500 hover:bg-green-600">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Active
                            </Badge>
                          )}
                          {isComingSoon && (
                            <Badge variant="secondary">
                              <Clock className="w-3 h-3 mr-1" />
                              Coming Soon
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{integration.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-xs text-gray-500 font-medium">{integration.category}</span>
                    {isComingSoon ? (
                      <Button variant="outline" size="sm" disabled className="bg-gray-100">
                        Coming Soon
                      </Button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700">
                          {isConnected ? "Connected" : "Connect"}
                        </span>
                        <Switch
                          checked={isConnected}
                          onCheckedChange={() => handleToggle(integration.id, integration.status)}
                          className="data-[state=checked]:bg-green-500"
                        />
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Need another integration?</h3>
              <p className="text-sm text-gray-600 mb-3">
                We're constantly adding new integrations. Let us know what you'd like to see next!
              </p>
              <Button variant="outline" size="sm" className="bg-white">
                Request Integration
              </Button>
            </div>
          </div>
        </Card>
      </div>
      <Toaster />
    </>
  )
}
