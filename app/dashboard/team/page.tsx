"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { UserPlus, MoreVertical, Shield, UsersIcon, Crown, Lock } from "lucide-react"
import { getUser } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

interface TeamMember {
  id: string
  name: string
  email: string
  avatar?: string
  role: "owner" | "admin" | "member"
  joinedAt: string
  lastActive: string
}

const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@acme.com",
    avatar: "/placeholder.svg",
    role: "owner",
    joinedAt: "2025-01-01",
    lastActive: "2 hours ago",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@acme.com",
    role: "admin",
    joinedAt: "2025-01-15",
    lastActive: "1 day ago",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@acme.com",
    role: "member",
    joinedAt: "2025-02-01",
    lastActive: "3 hours ago",
  },
]

export default function TeamPage() {
  const user = getUser()
  const { toast } = useToast()
  const [members, setMembers] = useState<TeamMember[]>(mockTeamMembers)
  const [inviteEmail, setInviteEmail] = useState("")
  const isTeamPlan = user?.tier === "team"

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "owner":
        return <Crown className="w-4 h-4" />
      case "admin":
        return <Shield className="w-4 h-4" />
      default:
        return <UsersIcon className="w-4 h-4" />
    }
  }

  const getRoleBadge = (role: string) => {
    const styles = {
      owner: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white",
      admin: "bg-blue-500 text-white",
      member: "bg-gray-200 text-gray-700",
    }
    return styles[role as keyof typeof styles] || styles.member
  }

  const handleInvite = () => {
    if (!inviteEmail) return

    toast({
      title: "Invitation Sent! 📧",
      description: `An invite has been sent to ${inviteEmail}`,
    })
    setInviteEmail("")
  }

  const handleRemoveMember = (memberId: string, memberName: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId))
    toast({
      title: "Member Removed",
      description: `${memberName} has been removed from the team`,
    })
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-gray-900">Team Management 👥</h1>
            <p className="text-gray-600">Manage your team members and their access levels</p>
          </div>
          {isTeamPlan && (
            <Button className="shadow-sm">
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
          )}
        </div>

        {!isTeamPlan && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Upgrade to Team Plan 🚀</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Collaborate with your team! Team plans include shared dashboards, centralized billing, user
                    management, and more. Starting at $75/month for 5 users.
                  </p>
                  <Button className="shadow-sm">Upgrade to Team</Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {isTeamPlan && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="p-4 bg-white">
              <p className="text-sm text-gray-600 mb-1">Team Members</p>
              <p className="text-3xl font-bold text-gray-900">{members.length}</p>
            </Card>
            <Card className="p-4 bg-white">
              <p className="text-sm text-gray-600 mb-1">Active Members</p>
              <p className="text-3xl font-bold text-green-600">{members.length}</p>
            </Card>
            <Card className="p-4 bg-white">
              <p className="text-sm text-gray-600 mb-1">Monthly Cost</p>
              <p className="text-3xl font-bold text-gray-900">${members.length * 15}</p>
            </Card>
          </div>
        )}

        {isTeamPlan && (
          <Card className="p-6 bg-white">
            <h3 className="font-semibold text-lg mb-4 text-gray-900">Invite New Member</h3>
            <div className="flex gap-3">
              <Input
                placeholder="email@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleInvite}>Send Invite</Button>
            </div>
          </Card>
        )}

        <Card className="bg-white">
          <div className="p-6 border-b">
            <h3 className="font-semibold text-lg text-gray-900">Team Members</h3>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member, idx) => (
                <motion.tr
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 ring-2 ring-white">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {member.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-500">{member.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getRoleBadge(member.role)} flex items-center gap-1 w-fit`}>
                      {getRoleIcon(member.role)}
                      {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">{member.joinedAt}</TableCell>
                  <TableCell className="text-sm text-gray-600">{member.lastActive}</TableCell>
                  <TableCell className="text-right">
                    {member.role !== "owner" && isTeamPlan && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Change Role</DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => handleRemoveMember(member.id, member.name)}
                          >
                            Remove Member
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
      <Toaster />
    </>
  )
}
