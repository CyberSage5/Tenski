"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GitPullRequest, GitMerge, MessageSquare, Lock } from "lucide-react"
import { getUser } from "@/lib/auth"
import { dashboardAPI } from "@/lib/api"
import { Line, Doughnut } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement)

export default function DashboardPage() {
  const user = getUser()
  const [isLoading, setIsLoading] = useState(true)
  const [metrics, setMetrics] = useState({
    fixesThisMonth: 0,
    fixesLimit: 50,
    hoursSaved: 0,
    successRate: 0,
    currentStreak: 0,
  })
  const [activity, setActivity] = useState<any[]>([])

  const [animatedMetrics, setAnimatedMetrics] = useState({
    fixes: 0,
    hours: 0,
    success: 0,
    streak: 0,
  })

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const data = await dashboardAPI.getMetrics()
        setMetrics({
          fixesThisMonth: data.metrics.fixes_month,
          fixesLimit: user?.tier === "free" ? 50 : 999999,
          hoursSaved: data.metrics.hours_saved,
          successRate: Math.round(data.metrics.success_rate * 100),
          currentStreak: 3,
        })
        setActivity(data.recent_activity)
      } catch (error) {
        console.log("[v0] Using mock data (API not available)")
        setMetrics({
          fixesThisMonth: 23,
          fixesLimit: user?.tier === "free" ? 50 : 999999,
          hoursSaved: 14.5,
          successRate: 87,
          currentStreak: 3,
        })
        setActivity([
          {
            id: 1,
            date: new Date(Date.now() - 3600000).toISOString(),
            repo: "tenski/frontend",
            type: "Build Error - Missing dependency",
            action: "auto_pr_merged",
          },
          {
            id: 2,
            date: new Date(Date.now() - 7200000).toISOString(),
            repo: "tenski/backend",
            type: "Test Failure - Timeout",
            action: "auto_pr_created",
          },
          {
            id: 3,
            date: new Date(Date.now() - 86400000).toISOString(),
            repo: "tenski/api",
            type: "Linting Error",
            action: "auto_pr_merged",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboard()
  }, [user])

  // Animate numbers on mount
  useEffect(() => {
    if (isLoading) return

    const duration = 1000
    const steps = 60
    const interval = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedMetrics({
        fixes: Math.floor(metrics.fixesThisMonth * progress),
        hours: Number((metrics.hoursSaved * progress).toFixed(2)),
        success: Math.floor(metrics.successRate * progress),
        streak: Math.floor(metrics.currentStreak * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedMetrics({
          fixes: metrics.fixesThisMonth,
          hours: metrics.hoursSaved,
          success: metrics.successRate,
          streak: metrics.currentStreak,
        })
      }
    }, interval)

    return () => clearInterval(timer)
  }, [isLoading, metrics])

  const isFreeUser = user?.tier === "free"
  const usagePercent = (metrics.fixesThisMonth / metrics.fixesLimit) * 100

  // Mock trend data
  const mockTrendData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Failures Fixed",
        data: [8, 12, 6, 15, 9, 11, 7],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        tension: 0.4,
      },
    ],
  }

  // Mock error types data
  const mockErrorTypes = {
    labels: ["Dependency Issues", "Test Failures", "Build Errors", "Linting", "Type Errors"],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"],
        borderWidth: 0,
      },
    ],
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gray-900">
          Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
        </h1>
        <p className="text-gray-600">Your CI/CD Health Overview</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 bg-white border-2 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-gray-600 mb-1 font-medium">Fixes This Month</p>
              <p className="text-3xl font-bold text-gray-900">
                {animatedMetrics.fixes}
                {isFreeUser && <span className="text-base text-gray-500 font-normal">/{metrics.fixesLimit}</span>}
              </p>
            </div>
            <div className="text-2xl">✅</div>
          </div>
          {isFreeUser && (
            <div className="space-y-2">
              <Progress value={usagePercent} className="h-2" />
              <p className="text-xs text-gray-500">{metrics.fixesLimit - metrics.fixesThisMonth} remaining</p>
            </div>
          )}
        </Card>

        <Card className="p-5 bg-white border-2 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-1 font-medium">Hours Saved</p>
              <p className="text-3xl font-bold text-gray-900">{animatedMetrics.hours}</p>
            </div>
            <div className="text-2xl">⏱️</div>
          </div>
        </Card>

        <Card className="p-5 bg-white border-2 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-1 font-medium">Success Rate</p>
              <p className="text-3xl font-bold text-gray-900">{animatedMetrics.success}%</p>
            </div>
            <div className="text-2xl">📈</div>
          </div>
        </Card>

        <Card className="p-5 bg-white border-2 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-600 mb-1 font-medium">Current Streak</p>
              <p className="text-3xl font-bold text-gray-900">{animatedMetrics.streak} days</p>
            </div>
            <div className="text-2xl">🔥</div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className={`relative ${isFreeUser ? "pointer-events-none" : ""}`}>
          {isFreeUser && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl border-2">
              <div className="text-center p-6">
                <Lock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="font-semibold text-gray-900 mb-2">Upgrade to access advanced analytics 📊</p>
                <p className="text-sm text-gray-600 mb-4">Pro plan unlocks detailed trends and insights</p>
                <Button size="sm">Upgrade to Pro</Button>
              </div>
            </div>
          )}
          <Card className={`p-5 bg-white border-2 ${isFreeUser ? "blur-sm" : ""}`}>
            <h3 className="text-sm font-semibold mb-4 text-gray-900">Failures Fixed (Last 7 Days)</h3>
            <div className="h-64">
              <Line
                data={mockTrendData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: {
                    y: { beginAtZero: true, grid: { color: "rgba(0, 0, 0, 0.05)" } },
                    x: { grid: { display: false } },
                  },
                }}
              />
            </div>
          </Card>
        </div>

        <div className={`relative ${isFreeUser ? "pointer-events-none" : ""}`}>
          {isFreeUser && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl border-2">
              <div className="text-center p-6">
                <Lock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="font-semibold text-gray-900 mb-2">Upgrade to see error distribution 🎯</p>
                <p className="text-sm text-gray-600 mb-4">Understand your failure patterns with Pro</p>
                <Button size="sm">Upgrade to Pro</Button>
              </div>
            </div>
          )}
          <Card className={`p-5 bg-white border-2 ${isFreeUser ? "blur-sm" : ""}`}>
            <h3 className="text-sm font-semibold mb-4 text-gray-900">Error Types Distribution</h3>
            <div className="h-64 flex items-center justify-center">
              <Doughnut
                data={mockErrorTypes}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { position: "right", labels: { boxWidth: 12, font: { size: 11 } } },
                  },
                }}
              />
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="p-5 bg-white border-2">
        <h3 className="text-sm font-semibold mb-4 text-gray-900">Recent Activity</h3>
        <div className="space-y-3">
          {activity.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8">No recent activity</p>
          ) : (
            activity.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border"
              >
                <div className="mt-1">
                  {item.action === "auto_pr_created" ? (
                    <GitPullRequest className="w-4 h-4 text-green-500" />
                  ) : item.action === "auto_pr_merged" ? (
                    <GitMerge className="w-4 h-4 text-purple-500" />
                  ) : (
                    <MessageSquare className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-gray-900">{item.repo}</span>
                    <Badge variant="secondary" className="text-xs capitalize">
                      {item.action.replace("auto_", "").replace("_", " ")}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600">{item.type}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(item.date).toLocaleString()}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
