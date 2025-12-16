"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Github,
  CheckCircle2,
  GitPullRequest,
  Clock,
  ArrowRight,
  ChevronDown,
  BarChart3,
  Shield,
  Bell,
  Activity,
  ExternalLink,
  Zap,
  Target,
  Brain,
  FileCode,
  GitMerge,
  Sparkles,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useState } from "react"

const features = [
  {
    icon: Brain,
    title: "Smart AI Analysis",
    emoji: "🧠",
    description: "Advanced ML models trained on millions of CI failures for accurate root cause detection",
  },
  {
    icon: GitPullRequest,
    title: "Automatic PRs",
    emoji: "🚀",
    description: "High-confidence fixes automatically create pull requests with detailed explanations",
  },
  {
    icon: Clock,
    title: "Time Tracking",
    emoji: "⏱️",
    description: "Real-time analytics show exact hours saved with detailed metrics and trends",
  },
  {
    icon: Target,
    title: "Confidence Scoring",
    emoji: "🎯",
    description: "Every fix includes confidence score. You control auto-merge threshold (50-95%)",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    emoji: "🔔",
    description: "Email, Slack, Discord, WhatsApp alerts for failures and fixes with customizable rules",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    emoji: "📊",
    description: "Comprehensive dashboards with failure trends, error types, and team performance insights",
  },
]

const howItWorks = [
  {
    step: "1",
    icon: Activity,
    title: "Monitor",
    description: "Connects to your GitHub repos and watches CI/CD pipelines in real-time",
  },
  {
    step: "2",
    icon: Brain,
    title: "Analyze",
    description: "AI examines logs, dependencies, configs, and history to identify root causes",
  },
  {
    step: "3",
    icon: FileCode,
    title: "Generate",
    description: "Creates precise fixes with confidence scoring based on similar successful resolutions",
  },
  {
    step: "4",
    icon: GitMerge,
    title: "Deploy",
    description: "Auto-creates PR for high confidence, adds comment for low confidence—you stay in control",
  },
]

export default function LandingPage() {
  const [featuresOpen, setFeaturesOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Tenski</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <div className="relative">
                <button
                  onMouseEnter={() => setFeaturesOpen(true)}
                  onMouseLeave={() => setFeaturesOpen(false)}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors py-2"
                >
                  Features
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <AnimatePresence>
                  {featuresOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.15 }}
                      onMouseEnter={() => setFeaturesOpen(true)}
                      onMouseLeave={() => setFeaturesOpen(false)}
                      className="absolute top-full left-0 mt-1 w-[420px] bg-white border rounded-xl shadow-2xl p-2"
                    >
                      {features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <div className="text-2xl flex-shrink-0">{feature.emoji}</div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900 mb-0.5">{feature.title}</p>
                            <p className="text-xs text-gray-600 leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Pricing
              </Link>
              <Link href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                How It Works
              </Link>
              <Link href="/about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                About
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/auth"
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block"
              >
                Sign In
              </Link>
              <Button asChild size="sm" className="rounded-lg bg-black hover:bg-gray-800">
                <Link href="/auth">Get Started Free</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border shadow-sm text-sm font-medium"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              AI-Powered CI/CD Failure Fixing
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-gray-900">
              Stop debugging.
              <br />
              Start shipping.
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Tenski uses AI to automatically fix your CI/CD pipeline failures.
              <br />
              <span className="font-semibold text-gray-900">Save 10+ hours per week.</span> Ship faster with confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="px-8 h-12 text-base rounded-xl bg-black hover:bg-gray-800 group" asChild>
                <Link href="/auth">
                  <Github className="w-5 h-5 mr-2" />
                  Install on GitHub
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="px-8 h-12 text-base rounded-xl bg-white border-2" asChild>
                <Link href="#how-it-works">See How It Works</Link>
              </Button>
            </div>

            <div className="pt-6 flex items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span>Free to start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span>2-min setup</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From failure detection to automatic fix in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {howItWorks.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 border-2 hover:border-gray-300 bg-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 text-6xl font-bold text-gray-100 leading-none p-4">
                    {item.step}
                  </div>
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center mb-4">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Everything You Need</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features designed for modern development teams
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-200 border-2 bg-white group hover:-translate-y-1">
                  <div className="text-4xl mb-4">{feature.emoji}</div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Simple Pricing</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Start free. Scale as you grow. No surprises.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                emoji: "🎁",
                description: "Perfect for testing & hobby projects",
                features: [
                  "Public repos only",
                  "50 fixes/month",
                  "7-day history",
                  "Basic dashboard",
                  "Email notifications",
                  "No auto-PR",
                  "No Slack/Discord",
                  "No CSV export",
                ],
                cta: "Start Free",
                popular: false,
              },
              {
                name: "Pro",
                price: "$9",
                period: "per month",
                emoji: "⚡",
                annual: "Save $18 — $90/year",
                description: "Best for indie hackers & solo devs",
                features: [
                  "Everything in Free",
                  "Unlimited fixes",
                  "Private repos",
                  "Unlimited history",
                  "Auto-PR enabled",
                  "Slack & Discord",
                  "Custom thresholds",
                  "CSV export",
                  "Priority support",
                ],
                cta: "Start Pro Trial",
                popular: true,
              },
              {
                name: "Team",
                price: "$15",
                period: "per user/month",
                emoji: "🚀",
                minimum: "Min 5 users • $75/month",
                description: "For growing engineering teams",
                features: [
                  "Everything in Pro",
                  "Team dashboard",
                  "Centralized billing",
                  "User management",
                  "Audit logs",
                  "Advanced analytics",
                  "API access",
                  "Dedicated support",
                  "SSO (coming soon)",
                ],
                cta: "Contact Sales",
                popular: false,
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-0 right-0 flex justify-center z-10">
                    <div className="bg-black text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}
                <Card
                  className={`p-8 h-full flex flex-col bg-white transition-all duration-300 ${
                    plan.popular
                      ? "border-2 border-black shadow-2xl scale-105 hover:scale-[1.07]"
                      : "border-2 hover:border-gray-300 hover:shadow-lg"
                  }`}
                >
                  <div className="text-5xl mb-4">{plan.emoji}</div>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-600">/{plan.period}</span>
                    </div>
                    {plan.annual && (
                      <p className="text-sm font-medium text-green-600 bg-green-50 inline-block px-3 py-1 rounded-full mb-2">
                        {plan.annual}
                      </p>
                    )}
                    {plan.minimum && <p className="text-xs text-gray-500 mb-2">{plan.minimum}</p>}
                    <p className="text-sm text-gray-600">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full h-12 text-base rounded-xl font-semibold ${
                      plan.popular ? "bg-black hover:bg-gray-800" : ""
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/auth">{plan.cta}</Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about Tenski</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How does Tenski compare to GitHub Copilot for debugging CI failures?",
                a: "GitHub Copilot assists with code suggestions during development, but doesn't automatically detect, analyze, or fix CI/CD failures. Tenski is purpose-built for CI pipelines—it monitors your builds 24/7, identifies failures the moment they occur, analyzes logs and context, and can automatically create PRs with fixes. Think of Copilot as a development assistant, Tenski as your dedicated CI reliability engineer.",
              },
              {
                q: "What happens if Tenski's fix is wrong? Can it break my production?",
                a: "Safety is our top priority. Tenski never touches production directly—it creates a pull request that goes through your normal review process. Every fix includes a confidence score (50-95%). You can configure auto-merge thresholds (e.g., only auto-merge fixes above 85%). For lower confidence, Tenski adds a comment with analysis instead of creating a PR. You remain in complete control.",
              },
              {
                q: "Does Tenski work with our CI provider? We don't use GitHub Actions.",
                a: "Currently, Tenski is optimized for GitHub Actions as it's the most widely used CI platform. Support for GitLab CI, CircleCI, Jenkins, and other providers is on our roadmap. If you're using a different provider, please reach out—we're prioritizing integrations based on customer demand.",
              },
              {
                q: "How is Tenski trained? Can it see our private code?",
                a: "Our ML models are trained on millions of public CI failures and resolutions. For your private repos, Tenski only accesses build logs, error messages, and the specific files related to failures—never your entire codebase. All data is encrypted in transit and at rest. We never use your private data to train our models. Enterprise plans can opt for on-premise deployment for maximum security.",
              },
              {
                q: "What's your average fix accuracy? How often does it actually work?",
                a: "Our overall success rate is 72% across all fix confidence levels. For high-confidence fixes (85%+), the success rate is 94%. Common fixes like dependency mismatches, config errors, and test updates have even higher success rates. For complex architectural issues, Tenski provides detailed analysis even when it can't generate a fix automatically.",
              },
              {
                q: "Can I use Tenski with monorepos? How does pricing work for large teams?",
                a: "Yes! Tenski works great with monorepos. It intelligently scopes fixes to affected packages. For pricing: Free tier supports public repos with limits. Pro ($9/month) is per-user for unlimited repos. Team plan ($15/user/month, min 5 users) adds centralized management, audit logs, and advanced analytics. Enterprise pricing available for 50+ users with custom SLAs.",
              },
            ].map((faq, index) => (
              <Card
                key={index}
                className="p-5 bg-white border-2 hover:border-gray-300 transition-colors cursor-pointer"
                onClick={() => setFaqOpen(faqOpen === index ? null : index)}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-gray-900">{faq.q}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${faqOpen === index ? "rotate-180" : ""}`}
                  />
                </div>
                <AnimatePresence>
                  {faqOpen === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-gray-600 leading-relaxed mt-3 pt-3 border-t">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">Ready to fix failures automatically?</h2>
          <p className="text-xl opacity-90">Join developers who save 10+ hours per week with Tenski.</p>
          <Button size="lg" variant="secondary" className="px-8 h-12 bg-white text-black hover:bg-gray-100" asChild>
            <Link href="/auth">
              <Github className="w-5 h-5 mr-2" />
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900">Tenski</span>
              </div>
              <p className="text-sm text-gray-600">AI-powered CI/CD failure fixing for modern development teams.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-900">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="#features" className="hover:text-gray-900">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-gray-900">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#how-it-works" className="hover:text-gray-900">
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-900">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/about" className="hover:text-gray-900">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-gray-900">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-gray-900">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-900">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="https://status.tenski.dev" className="hover:text-gray-900 flex items-center gap-1">
                    Status <ExternalLink className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link href="mailto:support@tenski.dev" className="hover:text-gray-900">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/auth" className="hover:text-gray-900">
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <p>© 2025 Tenski. Built for developers who ship fast.</p>
            <div className="flex items-center gap-4">
              <Shield className="w-4 h-4" />
              <span className="text-xs">GDPR Compliant</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
