"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, Zap, FileText } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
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
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
            <Shield className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mt-1">Last updated: January 15, 2025</p>
          </div>
        </div>

        <Card className="p-8 md:p-12 border-2 space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🔐 Your Privacy Matters</h2>
            <p className="text-gray-600 leading-relaxed">
              At Tenski, we take your privacy seriously. This policy explains how we collect, use, and protect your
              data.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">What We Collect</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>GitHub account information (username, email, avatar)</li>
              <li>Repository metadata and CI/CD failure logs</li>
              <li>Usage analytics and performance metrics</li>
              <li>Billing and payment information (via Stripe)</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">What We DON'T Collect</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Your source code (we only read build logs)</li>
              <li>Personal messages or communications</li>
              <li>Sensitive credentials or API keys</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">How We Use Your Data</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Analyzing CI/CD failures and generating fixes</li>
              <li>Improving our ML models and algorithms</li>
              <li>Providing customer support and service improvements</li>
              <li>Sending notifications about failures and fixes</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Data Security 🔒</h3>
            <p className="text-gray-600 leading-relaxed mb-3">
              We implement industry-standard security measures to protect your data:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
              <li>Regular security audits and penetration testing</li>
              <li>SOC 2 Type II compliant infrastructure</li>
              <li>GDPR compliant data processing</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900">Your Rights</h3>
            <p className="text-gray-600 leading-relaxed mb-3">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Access your data at any time</li>
              <li>Request data deletion</li>
              <li>Opt-out of analytics</li>
              <li>Export your data</li>
            </ul>
          </div>

          <div className="pt-6 border-t">
            <p className="text-sm text-gray-500">
              Questions about our privacy policy? Contact us at{" "}
              <a href="mailto:privacy@tenski.dev" className="text-blue-600 hover:underline">
                privacy@tenski.dev
              </a>
            </p>
          </div>
        </Card>

        <div className="mt-8 flex items-center justify-center gap-6">
          <Link href="/terms" className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
            <FileText className="w-4 h-4" />
            Terms of Service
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
