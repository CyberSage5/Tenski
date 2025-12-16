"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FileText, Zap, Shield } from "lucide-react"
import Link from "next/link"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Tenski</span>
            </Link>
            <Button asChild size="sm">
              <Link href="/auth">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Terms of Service</h1>
            <p className="text-sm text-gray-500 mt-1">Last updated: January 15, 2025</p>
          </div>
        </div>

        <Card className="p-8 md:p-12 border-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📜 Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By using Tenski, you agree to these terms. Please read them carefully. If you don't agree, please don't
              use our service.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Service Description</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              Tenski provides AI-powered CI/CD failure analysis and automated fix generation for GitHub repositories.
              Our service includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Automatic detection of pipeline failures</li>
              <li>AI-based root cause analysis</li>
              <li>Automated pull request creation for fixes</li>
              <li>Dashboard analytics and reporting</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">User Responsibilities</h3>
            <p className="text-gray-600 leading-relaxed mb-3">You agree to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Provide accurate account information</li>
              <li>Maintain the security of your account</li>
              <li>Not use the service for illegal purposes</li>
              <li>Review auto-generated PRs before merging</li>
              <li>Comply with GitHub's Terms of Service</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Billing and Payments</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Free tier: No payment required, limited features</li>
              <li>Pro plan: $9/month, billed monthly or $90/year</li>
              <li>Team plan: $15/user/month, minimum 5 users</li>
              <li>All payments processed securely via Stripe</li>
              <li>Refunds available within 14 days of purchase</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Limitations and Disclaimers</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              Tenski uses AI to generate fixes with varying confidence levels. While we strive for accuracy:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>We don't guarantee 100% success rate for all fixes</li>
              <li>You're responsible for reviewing and testing fixes</li>
              <li>We're not liable for downtime or deployment issues</li>
              <li>Service availability is not guaranteed (though we aim for 99.9% uptime)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Termination</h3>
            <p className="text-gray-600 leading-relaxed">
              You can cancel your subscription at any time. We reserve the right to suspend or terminate accounts that
              violate these terms or engage in abusive behavior.
            </p>
          </div>

          <div className="pt-6 border-t">
            <p className="text-sm text-gray-500">
              Questions about our terms? Contact us at{" "}
              <a href="mailto:legal@tenski.dev" className="text-blue-600 hover:underline">
                legal@tenski.dev
              </a>
            </p>
          </div>
        </Card>

        <div className="mt-8 flex items-center justify-center gap-6">
          <Link href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
            <Shield className="w-4 h-4" />
            Privacy Policy
          </Link>
          <Link href="/security" className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
            <Shield className="w-4 h-4" />
            Security
          </Link>
        </div>
      </div>
    </div>
  )
}
