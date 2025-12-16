"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Zap, Github } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Tenski</span>
            </Link>
            <Button asChild size="sm" className="bg-black hover:bg-gray-800">
              <Link href="/auth">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">About Tenski</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're building the future of CI/CD reliability—one automatic fix at a time.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="p-8 md:p-12 border-2">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The Problem</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Developers waste 11+ hours per month debugging CI/CD failures. A broken test here, a dependency mismatch
                there, a flaky Docker build at 3 AM. These aren't just annoyances—they're productivity killers that
                delay releases and burn engineering time.
              </p>
              <p>
                Most CI failures follow predictable patterns. Yet teams keep manually debugging the same types of issues
                over and over. GitHub Actions provides logs. CircleCI sends alerts. Jenkins shows red builds. But none
                of them fix the actual problem.
              </p>
            </div>
          </Card>

          <div className="h-12" />

          <Card className="p-8 md:p-12 border-2">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Solution</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Tenski watches your CI/CD pipelines 24/7. When a failure occurs, our AI analyzes the logs, examines your
                codebase context, and generates a fix within minutes. High-confidence fixes automatically create pull
                requests. Lower-confidence issues get detailed analysis comments.
              </p>
              <p>
                We trained our models on millions of real CI failures from open-source projects. The result: 72% overall
                success rate, 94% for high-confidence fixes. No manual debugging. No context switching. No lost
                afternoons.
              </p>
            </div>
          </Card>

          <div className="h-12" />

          <Card className="p-8 md:p-12 border-2">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Why We're Different</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="font-semibold text-gray-900">vs. GitHub Copilot:</p>
              <p>
                Copilot assists during development. Tenski is your CI reliability engineer—monitoring, detecting, and
                fixing failures automatically.
              </p>

              <p className="font-semibold text-gray-900 mt-6">vs. Manual Debugging:</p>
              <p>
                Manual debugging takes 30-90 minutes per failure. Tenski identifies and fixes most issues in under 5
                minutes.
              </p>

              <p className="font-semibold text-gray-900 mt-6">vs. Generic AI Tools:</p>
              <p>
                We're purpose-built for CI/CD. Our models understand build contexts, dependency graphs, test patterns,
                and CI-specific failure modes.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">Join us in eliminating CI failures</h2>
          <p className="text-xl opacity-90">Be part of the movement to make broken builds a thing of the past.</p>
          <Button size="lg" variant="secondary" className="px-8 h-12 bg-white text-black hover:bg-gray-100" asChild>
            <Link href="/auth">
              <Github className="w-5 h-5 mr-2" />
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t py-8 bg-white">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>© 2025 Tenski. Built for developers who ship fast.</p>
        </div>
      </footer>
    </div>
  )
}
