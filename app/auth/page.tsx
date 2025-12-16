"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Github } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { authAPI } from "@/lib/api"

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleGitHubLogin = async () => {
    setIsLoading(true)

    // In production, redirect to GitHub OAuth
    // For now, simulate the OAuth callback
    const urlParams = new URLSearchParams(window.location.search)
    const code = urlParams.get("code")

    if (code) {
      try {
        const { token, user } = await authAPI.githubLogin(code)
        localStorage.setItem("tenski_token", token)
        localStorage.setItem(
          "tenski_user",
          JSON.stringify({
            id: user.user_id.toString(),
            name: user.username,
            email: user.email || `${user.username}@github.com`,
            avatar: `https://github.com/${user.username}.png`,
            tier: user.tier || "free",
          }),
        )
        router.push("/dashboard")
      } catch (error) {
        console.error("[v0] Login error:", error)
        alert("Login failed. Please try again.")
        setIsLoading(false)
      }
    } else {
      // Redirect to GitHub OAuth
      const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || "YOUR_GITHUB_CLIENT_ID"
      const redirectUri = `${window.location.origin}/auth`
      const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=repo,read:user`

      // For demo purposes, simulate the callback
      setTimeout(() => {
        // Mock successful login
        localStorage.setItem("tenski_token", "mock_jwt_token_" + Date.now())
        localStorage.setItem(
          "tenski_user",
          JSON.stringify({
            id: "1",
            name: "Demo User",
            email: "demo@example.com",
            avatar: "https://github.com/github.png",
            tier: "free",
          }),
        )
        router.push("/dashboard")
      }, 1500)

      // Uncomment this in production:
      // window.location.href = githubAuthUrl
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="p-8 bg-white border shadow-sm">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold">Welcome to Tenski</h1>
              <p className="text-sm text-muted-foreground">Sign in to start fixing your CI/CD failures with AI</p>
            </div>

            <Button onClick={handleGitHubLogin} disabled={isLoading} size="lg" className="w-full">
              {isLoading ? (
                "Signing in..."
              ) : (
                <>
                  <Github className="w-4 h-4 mr-2" />
                  Sign in with GitHub
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground">
              By signing in, you agree to our{" "}
              <a href="/terms" className="underline hover:text-foreground">
                Terms
              </a>{" "}
              and{" "}
              <a href="/privacy" className="underline hover:text-foreground">
                Privacy Policy
              </a>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to home
          </a>
        </div>
      </motion.div>
    </div>
  )
}
