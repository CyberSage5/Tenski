"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  GitMerge,
  GitPullRequest,
  MessageSquare,
  Search,
  Filter,
  Download,
  ExternalLink,
  Calendar,
  Lock,
} from "lucide-react"
import { getUser } from "@/lib/auth"
import { Progress } from "@/components/ui/progress"
import { activityAPI } from "@/lib/api"

interface ActivityItem {
  id: string
  date: string
  repo: string
  errorType: string
  confidence: number
  action: "pr" | "comment"
  status: "merged" | "open" | "closed" | "comment"
  message: string
  severity: "high" | "medium" | "low"
}

export default function ActivityPage() {
  const user = getUser()
  const [searchQuery, setSearchQuery] = useState("")
  const [repoFilter, setRepoFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const isFreeUser = user?.tier === "free"

  useEffect(() => {
    async function fetchActivity() {
      try {
        const data = await activityAPI.getAll()
        // Transform API data to match our interface
        setActivities(
          data.items.map((item: any) => ({
            id: item.id.toString(),
            date: item.date,
            repo: item.repo,
            errorType: item.type || "Unknown",
            confidence: item.confidence || 0,
            action: item.action === "auto_pr_created" ? "pr" : "comment",
            status: item.status || "open",
            message: item.message || "",
            severity: item.severity || "medium",
          })),
        )
      } catch (error) {
        console.log("[v0] Using mock data (API not available)")
        setActivities([
          {
            id: "1",
            date: new Date(Date.now() - 3600000).toISOString(),
            repo: "tenski/frontend",
            errorType: "Dependency Issue",
            confidence: 92,
            action: "pr",
            status: "merged",
            message: "Fixed missing react-dom peer dependency",
            severity: "high",
          },
          {
            id: "2",
            date: new Date(Date.now() - 7200000).toISOString(),
            repo: "tenski/backend",
            errorType: "Test Failure",
            confidence: 88,
            action: "pr",
            status: "open",
            message: "Updated timeout values for async tests",
            severity: "medium",
          },
          {
            id: "3",
            date: new Date(Date.now() - 86400000).toISOString(),
            repo: "tenski/api",
            errorType: "Build Error",
            confidence: 95,
            action: "pr",
            status: "merged",
            message: "Fixed TypeScript compilation error in auth module",
            severity: "high",
          },
          {
            id: "4",
            date: new Date(Date.now() - 172800000).toISOString(),
            repo: "tenski/frontend",
            errorType: "Linting Error",
            confidence: 78,
            action: "comment",
            status: "comment",
            message: "Suggested ESLint rule updates",
            severity: "low",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchActivity()
  }, [])

  // Get unique repos and error types for filters
  const uniqueRepos = Array.from(new Set(activities.map((a) => a.repo)))
  const uniqueTypes = Array.from(new Set(activities.map((a) => a.errorType)))

  // Filter activities
  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.repo.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRepo = repoFilter === "all" || activity.repo === repoFilter
    const matchesType = typeFilter === "all" || activity.errorType === typeFilter
    return matchesSearch && matchesRepo && matchesType
  })

  const handleExport = async () => {
    if (isFreeUser) {
      alert("CSV export is only available for Pro+ users")
      return
    }

    try {
      const blob = await activityAPI.export()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `tenski-activity-${new Date().toISOString().split("T")[0]}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("[v0] Export failed:", error)
      alert("Export failed. Please try again.")
    }
  }

  const getStatusIcon = (action: string, status: string) => {
    if (status === "merged") return <GitMerge className="w-4 h-4 text-purple-500" />
    if (status === "open") return <GitPullRequest className="w-4 h-4 text-green-500" />
    if (status === "comment") return <MessageSquare className="w-4 h-4 text-blue-500" />
    return <GitPullRequest className="w-4 h-4 text-muted-foreground" />
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/50"
      case "medium":
        return "bg-orange-500/10 text-orange-500 border-orange-500/50"
      default:
        return "bg-blue-500/10 text-blue-500 border-blue-500/50"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Activity Log</h1>
          <p className="text-muted-foreground">Complete history of all fixes and analyses</p>
        </div>
        <Button onClick={handleExport} disabled={isFreeUser} className="gap-2">
          <Download className="w-4 h-4" />
          Export CSV
          {isFreeUser && <Lock className="w-4 h-4" />}
        </Button>
      </div>

      {/* Free User Warning */}
      {isFreeUser && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4 bg-blue-500/10 border-blue-500/50">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-blue-500 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-blue-500 mb-1">Limited History on Free Plan</h3>
                <p className="text-sm text-muted-foreground">
                  You're viewing the last 7 days. Upgrade to Pro for full history access and CSV export.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Filters */}
      <Card className="p-4">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={repoFilter} onValueChange={setRepoFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Repositories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Repositories</SelectItem>
              {uniqueRepos.map((repo) => (
                <SelectItem key={repo} value={repo}>
                  {repo}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Error Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Error Types</SelectItem>
              {uniqueTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {(searchQuery || repoFilter !== "all" || typeFilter !== "all") && (
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span>
              Showing {filteredActivities.length} of {activities.length} activities
            </span>
          </div>
        )}
      </Card>

      {/* Activity Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Repository</TableHead>
                <TableHead>Error Type</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    Loading activities...
                  </TableCell>
                </TableRow>
              ) : filteredActivities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No activities match your filters
                  </TableCell>
                </TableRow>
              ) : (
                filteredActivities.map((activity, index) => (
                  <motion.tr
                    key={activity.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="group hover:bg-muted/50"
                  >
                    <TableCell className="font-mono text-xs whitespace-nowrap">{activity.date}</TableCell>
                    <TableCell>
                      <a
                        href={`https://github.com/${activity.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-blue-500 transition-colors"
                      >
                        {activity.repo}
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getSeverityColor(activity.severity)}>
                        {activity.errorType}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 min-w-[100px]">
                        <Progress value={activity.confidence} className="h-2 flex-1" />
                        <span className="text-xs font-medium w-8">{activity.confidence}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusIcon(activity.action, activity.status)}</TableCell>
                    <TableCell>
                      <Badge variant={activity.status === "merged" ? "default" : "secondary"} className="capitalize">
                        {activity.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-md">
                      <p className="text-sm truncate">{activity.message}</p>
                    </TableCell>
                  </motion.tr>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </motion.div>

      {/* Pagination - Placeholder */}
      <div className="flex items-center justify-center gap-2">
        <Button variant="outline" size="sm" disabled>
          Previous
        </Button>
        <div className="flex items-center gap-1">
          <Button variant="default" size="sm">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
        </div>
        <Button variant="outline" size="sm">
          Next
        </Button>
      </div>
    </div>
  )
}
