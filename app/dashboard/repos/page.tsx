"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Github, Plus, ExternalLink, Lock, TrendingUp } from "lucide-react"
import { getUser } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { reposAPI } from "@/lib/api"

interface Repository {
  id: string
  name: string
  fullName: string
  isPrivate: boolean
  failuresMonth: number
  timeSaved: number
  enabled: boolean
  threshold: number
}

export default function ReposPage() {
  const user = getUser()
  const { toast } = useToast()
  const [repos, setRepos] = useState<Repository[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const isFreeUser = user?.tier === "free"

  useEffect(() => {
    async function fetchRepos() {
      try {
        const data = await reposAPI.getAll()
        setRepos(
          data.map((repo) => ({
            id: repo.id.toString(),
            name: repo.name.split("/")[1] || repo.name,
            fullName: repo.name,
            isPrivate: false, // Backend should provide this
            failuresMonth: repo.failures_month,
            timeSaved: 0, // Backend should calculate this
            enabled: repo.enabled,
            threshold: repo.threshold,
          })),
        )
      } catch (error) {
        console.log("[v0] Using mock data (API not available)")
        setRepos([
          {
            id: "1",
            name: "frontend",
            fullName: "tenski/frontend",
            isPrivate: false,
            failuresMonth: 12,
            timeSaved: 4.5,
            enabled: true,
            threshold: 0.85,
          },
          {
            id: "2",
            name: "backend",
            fullName: "tenski/backend",
            isPrivate: false,
            failuresMonth: 8,
            timeSaved: 3.2,
            enabled: true,
            threshold: 0.8,
          },
          {
            id: "3",
            name: "api",
            fullName: "tenski/api",
            isPrivate: true,
            failuresMonth: 5,
            timeSaved: 2.1,
            enabled: false,
            threshold: 0.9,
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchRepos()
  }, [])

  const handleToggleEnabled = async (repoId: string) => {
    const repo = repos.find((r) => r.id === repoId)
    if (!repo) return

    try {
      await reposAPI.update(Number(repoId), { enabled: !repo.enabled })
      setRepos((prev) =>
        prev.map((r) => {
          if (r.id === repoId) {
            const newEnabled = !r.enabled
            toast({
              title: newEnabled ? "Repository Enabled" : "Repository Disabled",
              description: `${r.fullName} has been ${newEnabled ? "enabled" : "disabled"}.`,
            })
            return { ...r, enabled: newEnabled }
          }
          return r
        }),
      )
    } catch (error) {
      console.error("[v0] Failed to toggle repo:", error)
      toast({
        title: "Error",
        description: "Failed to update repository. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleThresholdChange = async (repoId: string, value: number[]) => {
    try {
      await reposAPI.update(Number(repoId), { threshold: value[0] })
      setRepos((prev) => prev.map((repo) => (repo.id === repoId ? { ...repo, threshold: value[0] } : repo)))
    } catch (error) {
      console.error("[v0] Failed to update threshold:", error)
    }
  }

  const enabledRepos = repos.filter((r) => r.enabled).length
  const hasPrivateRepos = repos.some((r) => r.isPrivate)

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Repositories</h1>
            <p className="text-muted-foreground">
              Manage and monitor your installed repositories ({enabledRepos} active)
            </p>
          </div>
          <Button className="group">
            <Plus className="w-4 h-4 mr-2" />
            Add Repository
            <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Button>
        </div>

        {/* Free User Warning */}
        {isFreeUser && hasPrivateRepos && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-4 bg-orange-500/10 border-orange-500/50">
              <div className="flex items-start gap-3">
                <Lock className="w-5 h-5 text-orange-500 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-500 mb-1">Private Repositories Require Pro</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Upgrade to Pro to enable Tenski on private repositories and unlock unlimited fixes.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-orange-500 text-orange-500 hover:bg-orange-500/10 bg-transparent"
                  >
                    Upgrade to Pro
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Repositories Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Repository</TableHead>
                  <TableHead className="text-center">Failures/Month</TableHead>
                  <TableHead className="text-center">Time Saved</TableHead>
                  <TableHead className="text-center">Enabled</TableHead>
                  <TableHead>Confidence Threshold</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {repos.map((repo, index) => {
                  const isDisabledPrivate = isFreeUser && repo.isPrivate
                  return (
                    <motion.tr
                      key={repo.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group"
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Github className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{repo.fullName}</span>
                              {repo.isPrivate && (
                                <Badge variant="secondary" className="text-xs">
                                  <Lock className="w-3 h-3 mr-1" />
                                  Private
                                </Badge>
                              )}
                            </div>
                            {isDisabledPrivate && <p className="text-xs text-muted-foreground">Requires Pro plan</p>}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className="font-mono">
                          {repo.failuresMonth}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <TrendingUp className="w-4 h-4 text-green-500" />
                          <span className="font-medium">{repo.timeSaved}h</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Switch
                          checked={repo.enabled}
                          onCheckedChange={() => handleToggleEnabled(repo.id)}
                          disabled={isDisabledPrivate}
                          className="data-[state=checked]:bg-green-500"
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <Slider
                            value={[repo.threshold]}
                            onValueChange={(value) => handleThresholdChange(repo.id, value)}
                            min={0.5}
                            max={0.95}
                            step={0.05}
                            disabled={!repo.enabled || isDisabledPrivate}
                            className="flex-1"
                          />
                          <span className="text-sm font-medium w-12 text-right">
                            {(repo.threshold * 100).toFixed(0)}%
                          </span>
                        </div>
                      </TableCell>
                    </motion.tr>
                  )
                })}
              </TableBody>
            </Table>
          </Card>
        </motion.div>

        {/* Stats Summary */}
        <div className="grid sm:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Repositories</p>
              <p className="text-2xl font-bold">{repos.length}</p>
            </Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Active Monitoring</p>
              <p className="text-2xl font-bold text-green-500">{enabledRepos}</p>
            </Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Time Saved</p>
              <p className="text-2xl font-bold">
                {repos.reduce((acc, repo) => acc + (repo.enabled ? repo.timeSaved : 0), 0).toFixed(1)}h
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
      <Toaster />
    </>
  )
}
