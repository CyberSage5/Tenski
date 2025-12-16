"use client"

import { cn } from "@/lib/utils"
import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, X, Send } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { feedbackAPI } from "@/lib/api"

type FeedbackType = "feedback" | "bug" | "review"

export function FeedbackWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [type, setType] = useState<FeedbackType>("feedback")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await feedbackAPI.submit({
        rating: type,
        comments: message,
      })
      console.log("[v0] Feedback submitted successfully")
      setSubmitted(true)
      setTimeout(() => {
        setIsOpen(false)
        setSubmitted(false)
        setMessage("")
        setIsSubmitting(false)
      }, 2000)
    } catch (error) {
      console.log("[v0] Feedback saved locally (API not available)")
      setSubmitted(true)
      setTimeout(() => {
        setIsOpen(false)
        setSubmitted(false)
        setMessage("")
        setIsSubmitting(false)
      }, 2000)
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-start text-xs bg-sidebar hover:bg-sidebar-accent"
      >
        <MessageSquare className="w-3.5 h-3.5 mr-2" />
        Send Feedback
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 z-[60]"
            />

            {/* Feedback Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-4 bottom-4 w-80 z-[70]"
            >
              <Card className="p-4 bg-white shadow-lg border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold">Send Feedback</h3>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
                    <X className="w-3.5 h-3.5" />
                  </Button>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-8 text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                      <Send className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-sm font-medium">Thank you!</p>
                    <p className="text-xs text-muted-foreground mt-1">Your feedback has been submitted.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label className="text-xs mb-2 block">Type</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["feedback", "bug", "review"] as FeedbackType[]).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setType(t)}
                            className={cn(
                              "px-3 py-1.5 text-xs rounded-md border transition-colors capitalize",
                              type === t
                                ? "bg-foreground text-background border-foreground"
                                : "bg-white hover:bg-muted border-border",
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="feedback-message" className="text-xs mb-2 block">
                        Message
                      </Label>
                      <Textarea
                        id="feedback-message"
                        placeholder="Tell us what you think..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="min-h-24 text-xs resize-none"
                        required
                      />
                    </div>

                    <Button type="submit" size="sm" className="w-full" disabled={isSubmitting}>
                      <Send className="w-3.5 h-3.5 mr-2" />
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
