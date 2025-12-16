const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1"

export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any,
  ) {
    super(message)
    this.name = "APIError"
  }
}

function getAuthHeaders(): HeadersInit {
  const token = typeof window !== "undefined" ? localStorage.getItem("tenski_token") : null
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new APIError(errorData.message || `API Error: ${response.statusText}`, response.status, errorData)
  }

  return response.json()
}

// Auth API
export const authAPI = {
  githubLogin: async (code: string) => {
    return fetchAPI<{ token: string; user: any }>("/auth/github", {
      method: "POST",
      body: JSON.stringify({ code }),
    })
  },
}

// Dashboard API
export const dashboardAPI = {
  getMetrics: async () => {
    return fetchAPI<{
      metrics: { fixes_month: number; hours_saved: number; success_rate: number }
      recent_activity: Array<{
        id: number
        date: string
        repo: string
        type: string
        action: string
      }>
    }>("/dashboard")
  },
}

// Repositories API
export const reposAPI = {
  getAll: async () => {
    return fetchAPI<
      Array<{
        id: number
        name: string
        failures_month: number
        enabled: boolean
        threshold: number
      }>
    >("/repos")
  },
  update: async (repoId: number, data: { enabled?: boolean; threshold?: number }) => {
    return fetchAPI<{ id: number; enabled: boolean; threshold: number }>(`/repos/${repoId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  },
}

// Activity API
export const activityAPI = {
  getAll: async (page = 1, limit = 10) => {
    return fetchAPI<{
      items: Array<any>
      total: number
      pages: number
    }>(`/activity?page=${page}&limit=${limit}`)
  },
  export: async () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("tenski_token") : null
    const response = await fetch(`${API_BASE_URL}/activity/export`, {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
    if (!response.ok) {
      throw new APIError("Export failed", response.status)
    }
    return response.blob()
  },
}

// Billing API
export const billingAPI = {
  getInfo: async () => {
    return fetchAPI<{
      tier: string
      usage: { current: number; limit: number }
      invoices: Array<{ id: number; date: string; amount: number; status: string }>
    }>("/billing")
  },
  upgrade: async (tier: string) => {
    return fetchAPI<{ stripe_session_url: string }>("/billing/upgrade", {
      method: "POST",
      body: JSON.stringify({ tier }),
    })
  },
}

// Feedback API
export const feedbackAPI = {
  submit: async (data: { failure_id?: number; rating: string; comments: string }) => {
    return fetchAPI<{ status: string; feedback_id: number }>("/feedback/submit", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },
}

// Analytics API
export const analyticsAPI = {
  getUsage: async () => {
    return fetchAPI<{ month: string; total_fixes: number; failures: number }>("/analytics/usage")
  },
  getTrends: async () => {
    return fetchAPI<{ trends: Record<string, number> }>("/analytics/trends")
  },
  proactiveScan: async () => {
    return fetchAPI<{ status: string }>("/analytics/proactive_scan", {
      method: "POST",
    })
  },
  notify: async () => {
    return fetchAPI<{ status: string }>("/analytics/notify", {
      method: "POST",
    })
  },
}

// User API
export const userAPI = {
  getProfile: async () => {
    return fetchAPI<{
      id: number
      username: string
      tier: string
      email_notify: boolean
    }>("/user")
  },
}

// WebSocket for real-time events
export function connectWebSocket(onMessage: (data: any) => void): WebSocket | null {
  if (typeof window === "undefined") return null

  const token = localStorage.getItem("tenski_token")
  if (!token) return null

  const wsUrl =
    API_BASE_URL.replace("http://", "ws://").replace("https://", "wss://").replace("/api/v1", "") +
    `/ws/events?token=${token}`

  const ws = new WebSocket(wsUrl)

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data)
      onMessage(data)
    } catch (error) {
      console.error("[v0] WebSocket message parse error:", error)
    }
  }

  ws.onerror = (error) => {
    console.error("[v0] WebSocket error:", error)
  }

  ws.onclose = () => {
    console.log("[v0] WebSocket connection closed")
  }

  return ws
}
