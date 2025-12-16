"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle2, TrendingUp, CreditCard, Download, ExternalLink, Zap } from "lucide-react"
import { getUser } from "@/lib/auth"
import { billingAPI } from "@/lib/api"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    emoji: "🎁",
    features: [
      "Public repos only",
      "50 fixes per month",
      "7-day activity history",
      "Basic dashboard",
      "Email notifications",
      "5 repositories max",
    ],
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    emoji: "⚡",
    annual: "$90/year (Save $18)",
    features: [
      "Everything in Free",
      "Unlimited fixes",
      "Private repos",
      "Unlimited history",
      "Auto-PR enabled",
      "Slack & Discord integration",
      "Custom thresholds",
      "CSV export",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Team",
    price: "$15",
    period: "per user/month",
    emoji: "🚀",
    minimum: "Minimum 5 users ($75/month)",
    features: [
      "Everything in Pro",
      "Team management",
      "Shared dashboards",
      "User management",
      "Centralized billing",
      "Audit logs",
      "Advanced analytics",
      "API access",
      "Dedicated support",
    ],
  },
]

export default function BillingPage() {
  const user = getUser()
  const [billingData, setBillingData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchBilling() {
      try {
        const data = await billingAPI.getInfo()
        setBillingData(data)
        setIsLoading(false)
      } catch (error) {
        console.error("[v0] Failed to fetch billing:", error)
        setIsLoading(false)
      }
    }

    fetchBilling()
  }, [])

  const handleUpgrade = async (tier: string) => {
    try {
      const { stripe_session_url } = await billingAPI.upgrade(tier)
      window.location.href = stripe_session_url
    } catch (error) {
      console.error("[v0] Upgrade failed:", error)
      alert("Failed to initiate upgrade. Please try again.")
    }
  }

  const currentUsage = billingData?.usage.current || 45
  const usageLimit = billingData?.usage.limit || 50
  const usagePercent = (currentUsage / usageLimit) * 100

  if (!user) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gray-900">Billing & Usage 💳</h1>
        <p className="text-gray-600">Manage your subscription and view usage metrics</p>
      </div>

      {/* Current Plan Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="p-6 border-2 bg-gradient-to-br from-white to-gray-50">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-bold capitalize text-gray-900">{billingData?.tier || user.tier} Plan</h2>
                {user.tier === "free" && <Badge className="bg-blue-500">Current</Badge>}
              </div>
              <p className="text-gray-600">
                {user.tier === "free"
                  ? "Upgrade to unlock unlimited fixes and advanced features 🚀"
                  : "Thank you for supporting Tenski! 🎉"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-gray-900">
                {user.tier === "free" ? "$0" : user.tier === "pro" ? "$9" : "$15"}
              </p>
              <p className="text-sm text-gray-600">/month</p>
            </div>
          </div>

          {user.tier === "free" && (
            <div className="space-y-4 border-t pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">Monthly Usage</p>
                  <p className="text-sm text-gray-600">
                    {currentUsage} of {usageLimit} fixes used this month
                  </p>
                </div>
                <div className={`text-3xl font-bold ${usagePercent > 80 ? "text-orange-500" : "text-green-600"}`}>
                  {usagePercent.toFixed(0)}%
                </div>
              </div>
              <Progress value={usagePercent} className="h-3" />
              {usagePercent > 80 && (
                <p className="text-sm text-orange-600 flex items-center gap-2 font-medium">
                  <TrendingUp className="w-4 h-4" />
                  You're approaching your monthly limit. Consider upgrading to Pro for unlimited fixes!
                </p>
              )}
            </div>
          )}
        </Card>
      </motion.div>

      {/* Upgrade Options */}
      {user.tier === "free" && (
        <div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Upgrade Your Plan ⬆️</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {plans
              .filter((plan) => plan.name !== "Free")
              .map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card
                    className={`p-6 h-full flex flex-col border-2 transition-all hover:shadow-xl ${
                      plan.popular
                        ? "border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50"
                        : "hover:border-gray-300"
                    }`}
                  >
                    {plan.popular && (
                      <div className="mb-4">
                        <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                          <Zap className="w-3 h-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    <div className="text-4xl mb-3">{plan.emoji}</div>
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                        <span className="text-gray-600">/{plan.period}</span>
                      </div>
                      {plan.annual && (
                        <p className="text-sm font-medium text-green-600 bg-green-50 inline-block px-3 py-1 rounded-full">
                          {plan.annual}
                        </p>
                      )}
                      {plan.minimum && <p className="text-xs text-gray-500 mt-2">{plan.minimum}</p>}
                    </div>

                    <ul className="space-y-3 mb-6 flex-grow">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className="w-full h-12 text-base font-semibold"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => handleUpgrade(plan.name.toLowerCase())}
                    >
                      {plan.name === "Team" ? "Contact Sales" : `Upgrade to ${plan.name}`}
                    </Button>
                  </Card>
                </motion.div>
              ))}
          </div>
        </div>
      )}

      {/* Payment Method - Pro/Team only */}
      {user.tier !== "free" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-6 border-2 bg-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-gray-700" />
                <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
              </div>
              <Button variant="outline" size="sm">
                Update
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">•••• •••• •••• 4242</p>
                <p className="text-sm text-gray-600">Expires 12/2027</p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Invoices */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="p-6 border-2 bg-white">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Billing History 📜</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Invoice</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    Loading invoices...
                  </TableCell>
                </TableRow>
              ) : billingData?.invoices?.length > 0 ? (
                billingData.invoices.map((invoice: any) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.date}</TableCell>
                    <TableCell className="font-mono font-semibold">${invoice.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-700 capitalize">{invoice.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No invoices yet
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      </motion.div>

      {/* Manage Subscription */}
      {user.tier !== "free" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="p-6 border-2 bg-white">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Manage Subscription ⚙️</h2>
            <p className="text-sm text-gray-600 mb-4">
              Update your plan, payment method, or cancel your subscription through our billing portal powered by Stripe
            </p>
            <Button variant="outline" className="gap-2 bg-transparent">
              Open Billing Portal
              <ExternalLink className="w-4 h-4" />
            </Button>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
